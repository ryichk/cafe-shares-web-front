import React from 'react';

import { Card } from './Card';
import type { CardListProps } from './CardList';

export const CardList: React.FC<CardListProps> = ({ cafes }) => (
  <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
    {cafes.map((cafe) => (
      <Card key={cafe.id} cafe={cafe} />
    ))}
  </div>
);
