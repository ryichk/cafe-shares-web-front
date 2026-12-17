import React from 'react';

import type { Cafe } from '../lib/cafes/types';

export type AttributeKey = keyof Cafe['attributes'];

export const ATTRIBUTE_LABELS: Record<AttributeKey, string> = {
  wifi: 'Wi-Fi',
  privateRoom: '個室',
  nonSmoking: '禁煙席',
  parking: '駐車場',
  petAllowed: 'ペット可',
  cardAccepted: 'カード可',
};

const PATHS: Record<AttributeKey, React.ReactNode> = {
  wifi: (
    <>
      <path d='M2.5 9a15 15 0 0 1 19 0' />
      <path d='M5.5 12.5a10.5 10.5 0 0 1 13 0' />
      <path d='M8.6 16a6 6 0 0 1 6.8 0' />
      <circle cx='12' cy='19.2' r='1' fill='currentColor' stroke='none' />
    </>
  ),
  privateRoom: (
    <>
      <path d='M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16' />
      <path d='M3 21h18' />
      <circle cx='15.5' cy='12' r='1' fill='currentColor' stroke='none' />
    </>
  ),
  nonSmoking: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M5.5 5.5l13 13' />
      <path d='M8 15h7' />
      <path d='M17.5 13v4' />
    </>
  ),
  parking: (
    <>
      <rect x='4' y='4' width='16' height='16' rx='3' />
      <path d='M10 17V7h3.5a3 3 0 0 1 0 6H10' />
    </>
  ),
  petAllowed: (
    <>
      <circle cx='7' cy='8' r='1.8' />
      <circle cx='12' cy='5.8' r='1.8' />
      <circle cx='17' cy='8' r='1.8' />
      <path d='M12 11c3.2 0 5.5 2.4 5.5 5 0 1.8-1.4 3-3.2 3-1 0-1.5-.4-2.3-.4s-1.3.4-2.3.4c-1.8 0-3.2-1.2-3.2-3 0-2.6 2.3-5 5.5-5Z' />
    </>
  ),
  cardAccepted: (
    <>
      <rect x='3' y='6' width='18' height='13' rx='2.5' />
      <path d='M3 10h18' />
      <path d='M7 15h4' />
    </>
  ),
};

/** 属性（Wi-Fi・個室など）の線画アイコン。チップとバッジで共通利用する。 */
export const AttributeIcon: React.FC<{ attribute: AttributeKey; classes?: string }> = ({
  attribute,
  classes = 'h-4 w-4',
}) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    className={classes}
    fill='none'
    viewBox='0 0 24 24'
    stroke='currentColor'
    strokeWidth={1.8}
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    {PATHS[attribute]}
  </svg>
);
