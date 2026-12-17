import React from 'react';

import { Card } from './Card';
import type { CardListProps } from './CardList';

export const CardList: React.FC<CardListProps> = ({ cafes }) => (
  <>
    {cafes.map((cafe) => (
      <div className='m-auto my-4 lg:m-4' key={cafe.id}>
        <Card
          genre={cafe.genreLabel}
          area={cafe.areaLabel}
          id={cafe.id}
          imageURL={cafe.imageUrl}
          name={cafe.name}
          catchCopy={cafe.catchCopy}
        />
      </div>
    ))}
  </>
);
