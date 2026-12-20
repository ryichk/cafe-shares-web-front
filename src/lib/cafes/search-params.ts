import type { CafeSearchParams, CafeSortOrder } from './types';

/**
 * 検索条件のURL表現（/search/<query> と /api/search のクエリ）。
 * 既存URLとの互換のためキー名は従来通りとし、ここで自前の型へ変換する。
 * このファイルはクライアントからも import されるため、provider 実装や秘密情報を含めない。
 */
export const defaultSearchParams: CafeSearchParams = {
  start: 1,
  areaCode: 'Z011',
  keyword: '',
  wifi: false,
  privateRoom: false,
  nonSmoking: false,
  parking: false,
  petAllowed: false,
  cardAccepted: false,
  openNow: false,
  sortOrder: 'recommended',
};

const sortOrderFromCode = (code: string | null): CafeSortOrder => {
  if (code === '1') return 'name';
  if (code === '3') return 'area';
  return 'recommended';
};

export const sortOrderToCode = (sortOrder: CafeSortOrder): string => {
  if (sortOrder === 'name') return '1';
  if (sortOrder === 'area') return '3';
  return '4';
};

export const parseSearchParams = (
  query: Record<string, string | string[] | undefined> | string,
): CafeSearchParams => {
  const params =
    typeof query === 'string'
      ? new URLSearchParams(query)
      : new URLSearchParams(
          Object.entries(query).flatMap(([key, value]) =>
            value === undefined ? [] : [[key, Array.isArray(value) ? value[0] : value]],
          ),
        );
  const bool = (key: string) => params.get(key) === '1';
  const start = Number(params.get('start'));
  return {
    start: Number.isFinite(start) && start > 0 ? start : 1,
    areaCode: params.get('largeArea') ?? defaultSearchParams.areaCode,
    keyword: params.get('keyword') ?? '',
    wifi: bool('wifi'),
    privateRoom: bool('privateRoom'),
    nonSmoking: bool('noSmoking'),
    parking: bool('parking'),
    petAllowed: bool('pet'),
    cardAccepted: bool('card'),
    openNow: bool('openNow'),
    sortOrder: sortOrderFromCode(params.get('order')),
  };
};

export const serializeSearchParams = (params: CafeSearchParams): string => {
  const query = new URLSearchParams({
    start: String(params.start),
    largeArea: params.areaCode,
    keyword: params.keyword,
    wifi: params.wifi ? '1' : '0',
    privateRoom: params.privateRoom ? '1' : '0',
    noSmoking: params.nonSmoking ? '1' : '0',
    parking: params.parking ? '1' : '0',
    pet: params.petAllowed ? '1' : '0',
    card: params.cardAccepted ? '1' : '0',
    openNow: params.openNow ? '1' : '0',
    order: sortOrderToCode(params.sortOrder),
  });
  return query.toString();
};
