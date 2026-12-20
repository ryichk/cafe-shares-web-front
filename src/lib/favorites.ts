import type { Cafe } from './cafes/types';

/**
 * お気に入り（アカウント不要、ユーザー端末の localStorage 保存）。
 *
 * 保存するのは一覧表示に必要な最小限の項目だけにする。
 * データ提供元の取得情報をサーバー側に複製保存するのではなく、
 * ユーザー自身の端末に、本人が登録した店舗の表示用情報だけを置く。
 */
export interface FavoriteCafe {
  id: string;
  name: string;
  imageUrl: string;
  genreLabel: string;
  areaLabel: string;
  stationName: string;
  budgetLabel: string;
  /** 営業中バッジ判定用 */
  openingHours: string;
  closedDays: string;
  /** 登録日時（新しい順の表示用） */
  savedAt: number;
}

export const FAVORITES_STORAGE_KEY = 'cafe-shares:favorites:v1';
export const FAVORITES_CHANGED_EVENT = 'cafe-shares:favorites-changed';

export const toFavorite = (cafe: Cafe, savedAt: number): FavoriteCafe => ({
  id: cafe.id,
  name: cafe.name,
  imageUrl: cafe.imageUrl,
  genreLabel: cafe.genreLabel,
  areaLabel: cafe.areaLabel,
  stationName: cafe.stationName,
  budgetLabel: cafe.budgetLabel,
  openingHours: cafe.openingHours,
  closedDays: cafe.closedDays,
  savedAt,
});

/** お気に入り一覧で既存カードを再利用するための変換。保存していない項目は空にする */
export const favoriteToCafe = (favorite: FavoriteCafe): Cafe => ({
  id: favorite.id,
  name: favorite.name,
  catchCopy: '',
  genreLabel: favorite.genreLabel,
  areaLabel: favorite.areaLabel,
  imageUrl: favorite.imageUrl,
  address: '',
  stationName: favorite.stationName,
  latitude: 0,
  longitude: 0,
  externalUrl: '',
  budgetLabel: favorite.budgetLabel,
  attributes: {
    wifi: null,
    privateRoom: null,
    nonSmoking: null,
    parking: null,
    petAllowed: null,
    cardAccepted: null,
  },
  openingHours: favorite.openingHours,
  closedDays: favorite.closedDays,
  details: [],
});

const isFavoriteCafe = (value: unknown): value is FavoriteCafe => {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    record.id !== '' &&
    typeof record.name === 'string' &&
    typeof record.savedAt === 'number'
  );
};

const str = (value: unknown): string => (typeof value === 'string' ? value : '');

/** localStorage の生文字列を検証して読む。壊れたデータは空として扱う */
export const parseFavorites = (raw: string | null): Array<FavoriteCafe> => {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    return parsed
      .filter(isFavoriteCafe)
      .filter((favorite) => {
        if (seen.has(favorite.id)) return false;
        seen.add(favorite.id);
        return true;
      })
      .map((favorite) => ({
        id: favorite.id,
        name: favorite.name,
        imageUrl: str(favorite.imageUrl),
        genreLabel: str(favorite.genreLabel),
        areaLabel: str(favorite.areaLabel),
        stationName: str(favorite.stationName),
        budgetLabel: str(favorite.budgetLabel),
        openingHours: str(favorite.openingHours),
        closedDays: str(favorite.closedDays),
        savedAt: favorite.savedAt,
      }))
      .sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
};

export const isFavorite = (favorites: Array<FavoriteCafe>, id: string): boolean =>
  favorites.some((favorite) => favorite.id === id);

/** 登録／解除の切り替え。登録時は先頭（最新）に置く */
export const toggleFavorite = (
  favorites: Array<FavoriteCafe>,
  favorite: FavoriteCafe,
): { favorites: Array<FavoriteCafe>; added: boolean } => {
  if (isFavorite(favorites, favorite.id)) {
    return { favorites: favorites.filter((item) => item.id !== favorite.id), added: false };
  }
  return { favorites: [favorite, ...favorites], added: true };
};

export const loadFavorites = (): Array<FavoriteCafe> => {
  if (typeof window === 'undefined') return [];
  try {
    return parseFavorites(window.localStorage.getItem(FAVORITES_STORAGE_KEY));
  } catch {
    return [];
  }
};

export const saveFavorites = (favorites: Array<FavoriteCafe>): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // 保存できない環境（容量超過・プライベートモード等）では黙って諦める
  }
  window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));
};

/** 現在のお気に入りを切り替えて保存し、登録されたかどうかを返す */
export const toggleAndSaveFavorite = (cafe: Cafe): boolean => {
  const { favorites, added } = toggleFavorite(loadFavorites(), toFavorite(cafe, Date.now()));
  saveFavorites(favorites);
  return added;
};
