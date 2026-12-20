import React, { useSyncExternalStore } from 'react';

import { HeartIcon } from '../icons';
import type { Cafe } from '../lib/cafes/types';
import {
  FAVORITES_CHANGED_EVENT,
  FAVORITES_STORAGE_KEY,
  isFavorite,
  loadFavorites,
  toggleAndSaveFavorite,
} from '../lib/favorites';
import * as gtag from '../lib/gtag';

const subscribe = (onChange: () => void): (() => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key === FAVORITES_STORAGE_KEY) onChange();
  };
  window.addEventListener(FAVORITES_CHANGED_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(FAVORITES_CHANGED_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
};

// useSyncExternalStore はスナップショットの同一性を要求するため、
// localStorage の生文字列が変わらない間は同じ配列を返す
let cachedRaw: string | null = null;
let cachedFavorites = loadFavorites();
const getSnapshot = () => {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedFavorites = loadFavorites();
  }
  return cachedFavorites;
};
const getServerSnapshot = () => cachedFavorites;

export const useFavorites = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

/**
 * お気に入り登録ボタン。カード全体がリンクのため、クリックは遷移させない。
 * variant: 'photo' は写真上の丸ボタン、'labeled' は文字付きボタン（詳細ページ用）
 */
export const FavoriteButton: React.FC<{ cafe: Cafe; variant?: 'photo' | 'labeled' }> = ({
  cafe,
  variant = 'photo',
}) => {
  const favorites = useFavorites();
  const active = isFavorite(favorites, cafe.id);

  const onClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const added = toggleAndSaveFavorite(cafe);
    gtag.event({
      action: added ? 'favorite_add' : 'favorite_remove',
      category: 'Favorites',
      label: cafe.name,
    });
  };

  const label = active ? 'お気に入りから外す' : 'お気に入りに登録する';

  if (variant === 'labeled') {
    return (
      <button
        type='button'
        onClick={onClick}
        aria-pressed={active}
        className={`btn btn-sm gap-1.5 rounded-full shadow-sm ${
          active
            ? 'border-terracotta bg-terracotta text-white hover:opacity-90'
            : 'border-line bg-surface text-ink hover:border-terracotta hover:text-terracotta'
        }`}
      >
        <HeartIcon classes={`h-4 w-4 ${active ? 'fill-current' : ''}`} />
        {active ? 'お気に入り済み' : 'お気に入り'}
      </button>
    );
  }

  return (
    <button
      type='button'
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition hover:scale-105 ${
        active ? 'bg-terracotta text-white' : 'bg-surface/90 text-muted hover:text-terracotta'
      }`}
    >
      <HeartIcon classes={`h-5 w-5 ${active ? 'fill-current' : ''}`} />
    </button>
  );
};
