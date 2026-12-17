import Link from 'next/link';
import React from 'react';

import { LocationIcon } from '../../../icons';
import type { CardProps } from './Card';

export const Card: React.FC<CardProps> = ({ genre, area, id, imageURL, name, catchCopy }) => (
  <Link
    href={`/cafe/${id}`}
    className='card bg-white max-w-xs shadow-md w-screen min-h-full dark:bg-gray-700 cursor-pointer transition ease-in-out hover:scale-105'
  >
    <div
      className='h-52'
      style={{
        background: `no-repeat center / cover url(${imageURL})`,
      }}
    />
    <div className='max-w-md card-body p-4 lg:p-3'>
      <h2 className='card-title dark:text-gray-300'>{name}</h2>
      <p className='text-sm dark:text-gray-300'>{catchCopy}</p>
      <p className='text-xs mt-4 text-gray-500 dark:text-gray-400'>{genre}</p>
      <div className='mt-2'>
        <LocationIcon classes='inline h-4 w-4 mr-1 text-gray-500 dark:text-gray-400' />
        <p className='inline-block my-0 text-xs text-gray-500 dark:text-gray-400'>{area}</p>
      </div>
    </div>
  </Link>
);
