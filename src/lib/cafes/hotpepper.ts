import type { Cafe, CafeSearchParams, CafeSearchResult } from './types';
import { emptySearchResult } from './types';
import { sortOrderToCode } from './search-params';

/**
 * ホットペッパーグルメAPI provider（サーバー専用）。
 * API_KEY はサーバー側の環境変数でのみ参照し、クライアントへ露出させない。
 * このモジュールは getServerSideProps / API ルートからのみ import すること。
 */

const ENDPOINT = 'https://webservice.recruit.co.jp/hotpepper/gourmet/v1/';
const CAFE_GENRE_CODE = 'G014';

interface HotpepperShop {
  id: string;
  name: string;
  address: string;
  station_name: string;
  large_area: { name: string };
  middle_area: { name: string };
  lat: number;
  lng: number;
  genre: { name: string };
  sub_genre?: { name: string };
  budget: { average: string };
  budget_memo: string;
  catch: string;
  capacity: number;
  party_capacity: number;
  wedding: string;
  charter: string;
  access: string;
  urls: { pc: string };
  photo: { pc: { l: string } };
  open: string;
  midnight: string;
  close: string;
  wifi: string;
  private_room: string;
  horigotatsu: string;
  tatami: string;
  card: string;
  non_smoking: string;
  parking: string;
  english: string;
  pet: string;
  child: string;
  lunch: string;
  course: string;
  free_drink: string;
  free_food: string;
  barrier_free: string;
  shop_detail_memo: string;
  other_memo: string;
}

interface HotpepperResponse {
  results: {
    results_available?: number;
    results_returned?: number;
    results_start?: number;
    shop?: Array<HotpepperShop>;
    error?: Array<{ code: number; message: string }>;
  };
}

const yesNo = (value: string): boolean | null => {
  if (!value) return null;
  // 「不可」は「可」を含むため、否定を先に判定する。
  if (value.includes('不可') || value.includes('なし')) return false;
  // non_smoking の「喫煙可」は禁煙ではない。
  if (value.includes('喫煙可') && !value.includes('禁煙')) return false;
  if (value.includes('あり') || value.includes('可') || value.includes('禁煙')) return true;
  return null;
};

export const mapHotpepperShop = (shop: HotpepperShop): Cafe => ({
  id: String(shop.id),
  name: shop.name,
  catchCopy: shop.catch ?? '',
  genreLabel: shop.sub_genre?.name
    ? `${shop.genre.name} / ${shop.sub_genre.name}`
    : shop.genre.name,
  areaLabel: `${shop.large_area.name} ${shop.middle_area.name}`,
  imageUrl: shop.photo.pc.l,
  address: shop.address,
  stationName: shop.station_name,
  latitude: Number(shop.lat),
  longitude: Number(shop.lng),
  externalUrl: shop.urls.pc,
  budgetLabel: shop.budget?.average ?? '',
  openingHours: shop.open ?? '',
  closedDays: shop.close ?? '',
  attributes: {
    wifi: yesNo(shop.wifi),
    privateRoom: yesNo(shop.private_room),
    nonSmoking: yesNo(shop.non_smoking),
    parking: yesNo(shop.parking),
    petAllowed: yesNo(shop.pet),
    cardAccepted: yesNo(shop.card),
  },
  details: [
    { label: 'アクセス', value: shop.access },
    { label: '住所', value: shop.address },
    { label: '最寄駅', value: shop.station_name },
    { label: '営業時間', value: shop.open },
    { label: '23時以降', value: shop.midnight },
    { label: '定休日', value: shop.close },
    { label: 'ランチ', value: shop.lunch },
    { label: 'コース', value: shop.course },
    { label: '飲み放題', value: shop.free_drink },
    { label: '食べ放題', value: shop.free_food },
    { label: '英語メニュー', value: shop.english },
    { label: '予算', value: shop.budget?.average ?? '' },
    { label: '予算備考', value: shop.budget_memo },
    { label: 'カード決済', value: shop.card },
    { label: '総席数', value: `${shop.capacity}席` },
    { label: '個室', value: shop.private_room },
    { label: '掘りごたつ', value: shop.horigotatsu },
    { label: '座敷', value: shop.tatami },
    { label: 'パーティ収容人数', value: `${shop.party_capacity}人` },
    { label: 'ウェディング・二次会利用', value: shop.wedding },
    { label: '貸切', value: shop.charter },
    { label: 'Wifi', value: shop.wifi },
    { label: '駐車場', value: shop.parking },
    { label: 'お子様連れ', value: shop.child },
    { label: 'バリアフリー', value: shop.barrier_free },
    { label: 'ペット', value: shop.pet },
    { label: 'お店の詳細', value: shop.shop_detail_memo },
    { label: 'その他', value: shop.other_memo },
  ],
});

const fetchHotpepper = async (
  params: Record<string, string>,
): Promise<HotpepperResponse | null> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  const query = new URLSearchParams({
    key: apiKey,
    format: 'json',
    genre: CAFE_GENRE_CODE,
    ...params,
  });
  try {
    const response = await fetch(`${ENDPOINT}?${query.toString()}`);
    if (!response.ok) return null;
    const data = (await response.json()) as HotpepperResponse;
    if (data.results.error) return null;
    return data;
  } catch {
    return null;
  }
};

export const searchCafes = async (params: CafeSearchParams): Promise<CafeSearchResult> => {
  const data = await fetchHotpepper({
    start: String(params.start),
    // 営業中絞り込みは取得後にクライアント側で判定するため、1回あたりの母数を増やす。
    // APIの上限は100件だが、初期表示のカード数とHTMLサイズのバランスで30件にする。
    count: params.openNow ? '30' : '10',
    large_area: params.areaCode,
    keyword: params.keyword.replace(/\u3000/g, ' '),
    wifi: params.wifi ? '1' : '0',
    private_room: params.privateRoom ? '1' : '0',
    no_smoking: params.nonSmoking ? '1' : '0',
    parking: params.parking ? '1' : '0',
    pet: params.petAllowed ? '1' : '0',
    card: params.cardAccepted ? '1' : '0',
    order: sortOrderToCode(params.sortOrder),
  });
  if (!data) return emptySearchResult(params.start);
  const shops = data.results.shop ?? [];
  return {
    cafes: shops.map(mapHotpepperShop),
    totalCount: Number(data.results.results_available ?? 0),
    returnedCount: Number(data.results.results_returned ?? shops.length),
    start: Number(data.results.results_start ?? params.start),
    unavailable: false,
  };
};

export const getCafeById = async (id: string): Promise<Cafe | null> => {
  const data = await fetchHotpepper({ id });
  const shop = data?.results.shop?.[0];
  return shop ? mapHotpepperShop(shop) : null;
};
