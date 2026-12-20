import type { Cafe } from '../src/lib/cafes/types';
import {
  favoriteToCafe,
  isFavorite,
  parseFavorites,
  toFavorite,
  toggleFavorite,
} from '../src/lib/favorites';

const cafe = (id: string): Cafe => ({
  id,
  name: `カフェ${id}`,
  catchCopy: 'キャッチ',
  genreLabel: 'カフェ',
  areaLabel: '恵比寿',
  imageUrl: 'https://example.com/photo.jpg',
  address: '東京都渋谷区',
  stationName: '恵比寿',
  latitude: 35.6,
  longitude: 139.7,
  externalUrl: 'https://example.com/shop',
  budgetLabel: '1000円',
  attributes: {
    wifi: true,
    privateRoom: null,
    nonSmoking: null,
    parking: null,
    petAllowed: null,
    cardAccepted: null,
  },
  openingHours: '月～日: 11:00～22:00',
  closedDays: 'なし',
  details: [{ label: '住所', value: '東京都渋谷区' }],
});

describe('favorites', () => {
  test('登録と解除が切り替わる', () => {
    const first = toggleFavorite([], toFavorite(cafe('a'), 100));
    expect(first.added).toBe(true);
    expect(isFavorite(first.favorites, 'a')).toBe(true);

    const second = toggleFavorite(first.favorites, toFavorite(cafe('a'), 200));
    expect(second.added).toBe(false);
    expect(second.favorites).toEqual([]);
  });

  test('新しい登録が先頭に来る', () => {
    const list = toggleFavorite(
      toggleFavorite([], toFavorite(cafe('a'), 100)).favorites,
      toFavorite(cafe('b'), 200),
    ).favorites;
    expect(list.map((favorite) => favorite.id)).toEqual(['b', 'a']);
  });

  test('保存項目は表示に必要な最小限だけ', () => {
    const favorite = toFavorite(cafe('a'), 100);
    expect(Object.keys(favorite).sort()).toEqual(
      [
        'areaLabel',
        'budgetLabel',
        'closedDays',
        'genreLabel',
        'id',
        'imageUrl',
        'name',
        'openingHours',
        'savedAt',
        'stationName',
      ].sort(),
    );
  });

  test('壊れた保存データは空として扱い、不正な項目は除く', () => {
    expect(parseFavorites(null)).toEqual([]);
    expect(parseFavorites('not json')).toEqual([]);
    expect(parseFavorites('{"a":1}')).toEqual([]);
    const raw = JSON.stringify([
      toFavorite(cafe('a'), 100),
      { id: '', name: 'x', savedAt: 1 },
      { name: 'idなし', savedAt: 1 },
      toFavorite(cafe('a'), 300),
      toFavorite(cafe('b'), 200),
    ]);
    const parsed = parseFavorites(raw);
    expect(parsed.map((favorite) => favorite.id)).toEqual(['b', 'a']);
  });

  test('一覧カード用に変換でき、営業時間を引き継ぐ', () => {
    const converted = favoriteToCafe(toFavorite(cafe('a'), 100));
    expect(converted.name).toBe('カフェa');
    expect(converted.openingHours).toBe('月～日: 11:00～22:00');
    expect(converted.details).toEqual([]);
  });
});
