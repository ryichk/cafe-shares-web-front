import type { Cafe, CafeSearchParams, CafeSearchResult } from './types';

/**
 * プレビュー・開発用のモック provider。
 * 環境変数 CAFE_DATA_PROVIDER=mock のときだけ使われる。本番では使わない。
 * 写真は gradient: プレースホルダーで表示し、実写真の見え方とは異なる。
 */
const mockCafes: Array<Cafe> = [
  {
    id: 'mock-1',
    name: 'サンプルカフェ 恵比寿',
    catchCopy: 'Wi-Fiと電源のある、作業向きの落ち着いたカフェ',
    genreLabel: 'カフェ / コーヒー',
    areaLabel: '東京都 恵比寿',
    imageUrl: 'gradient:sage',
    address: '東京都渋谷区恵比寿（サンプル）',
    stationName: '恵比寿',
    latitude: 35.6467,
    longitude: 139.7101,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1000円',
    attributes: { wifi: true, privateRoom: false, nonSmoking: true, parking: false, petAllowed: false, cardAccepted: true },
    openingHours: '10:00-22:00（サンプル）',
    closedDays: 'なし',
    details: [
      { label: 'アクセス', value: '恵比寿駅から徒歩5分（サンプル）' },
      { label: '営業時間', value: '10:00-22:00（サンプル）' },
      { label: 'Wifi', value: 'あり' },
      { label: '禁煙席', value: '禁煙' },
    ],
  },
  {
    id: 'mock-2',
    name: 'サンプルカフェ 渋谷',
    catchCopy: '個室のある、打ち合わせにも使えるカフェ',
    genreLabel: 'カフェ',
    areaLabel: '東京都 渋谷',
    imageUrl: 'gradient:cream',
    address: '東京都渋谷区（サンプル）',
    stationName: '渋谷',
    latitude: 35.6595,
    longitude: 139.7005,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1500円',
    attributes: { wifi: true, privateRoom: true, nonSmoking: true, parking: false, petAllowed: false, cardAccepted: true },
    openingHours: '9:00-23:00（サンプル）',
    closedDays: 'なし',
    details: [
      { label: 'アクセス', value: '渋谷駅から徒歩3分（サンプル）' },
      { label: '営業時間', value: '9:00-23:00（サンプル）' },
      { label: '個室', value: 'あり' },
    ],
  },
  {
    id: 'mock-3',
    name: 'サンプルカフェ 新宿',
    catchCopy: 'ペット同伴OKのテラス席があるカフェ',
    genreLabel: 'カフェ / スイーツ',
    areaLabel: '東京都 新宿',
    imageUrl: 'gradient:terracotta',
    address: '東京都新宿区（サンプル）',
    stationName: '新宿',
    latitude: 35.6909,
    longitude: 139.7003,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1200円',
    attributes: { wifi: false, privateRoom: false, nonSmoking: false, parking: true, petAllowed: true, cardAccepted: false },
    openingHours: '',
    closedDays: '',
    details: [
      { label: 'アクセス', value: '新宿駅から徒歩7分（サンプル）' },
      { label: 'ペット', value: '可' },
    ],
  },
  {
    id: 'mock-4',
    name: 'サンプルカフェ 中目黒',
    catchCopy: '川沿いのテラスでゆっくり過ごせる、緑の多いカフェ',
    genreLabel: 'カフェ / テラス',
    areaLabel: '東京都 中目黒',
    imageUrl: 'gradient:forest',
    address: '東京都目黒区（サンプル）',
    stationName: '中目黒',
    latitude: 35.6444,
    longitude: 139.6992,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1800円',
    attributes: { wifi: true, privateRoom: false, nonSmoking: true, parking: false, petAllowed: true, cardAccepted: true },
    openingHours: '11:00-21:00（サンプル）',
    closedDays: 'なし',
    details: [
      { label: 'アクセス', value: '中目黒駅から徒歩4分（サンプル）' },
      { label: '営業時間', value: '11:00-21:00（サンプル）' },
      { label: 'Wifi', value: 'あり' },
      { label: 'ペット', value: 'テラス席のみ可' },
    ],
  },
  {
    id: 'mock-5',
    name: 'サンプルカフェ 池袋',
    catchCopy: '広い店内と個室で、グループ利用にも向いたカフェ',
    genreLabel: 'カフェ / ダイニング',
    areaLabel: '東京都 池袋',
    imageUrl: 'gradient:sand',
    address: '東京都豊島区（サンプル）',
    stationName: '池袋',
    latitude: 35.7289,
    longitude: 139.7104,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '2000円',
    attributes: { wifi: true, privateRoom: true, nonSmoking: true, parking: true, petAllowed: false, cardAccepted: true },
    openingHours: '10:00-23:00（サンプル）',
    closedDays: 'なし',
    details: [
      { label: 'アクセス', value: '池袋駅から徒歩6分（サンプル）' },
      { label: '営業時間', value: '10:00-23:00（サンプル）' },
      { label: '個室', value: 'あり（4〜10名）' },
      { label: '駐車場', value: 'あり' },
    ],
  },
  {
    id: 'mock-6',
    name: 'サンプルカフェ 吉祥寺',
    catchCopy: '自家焙煎コーヒーと手作りケーキが人気の小さなカフェ',
    genreLabel: 'カフェ / スイーツ',
    areaLabel: '東京都 吉祥寺',
    imageUrl: 'gradient:dusk',
    address: '東京都武蔵野市（サンプル）',
    stationName: '吉祥寺',
    latitude: 35.7023,
    longitude: 139.5795,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '900円',
    attributes: { wifi: false, privateRoom: false, nonSmoking: true, parking: false, petAllowed: false, cardAccepted: false },
    openingHours: '9:00-19:00（サンプル）',
    closedDays: 'なし',
    details: [
      { label: 'アクセス', value: '吉祥寺駅から徒歩8分（サンプル）' },
      { label: '営業時間', value: '9:00-19:00（サンプル）' },
      { label: '禁煙席', value: '全席禁煙' },
    ],
  },
];

export const searchCafesMock = async (
  params: CafeSearchParams,
): Promise<CafeSearchResult> => {
  const filtered = mockCafes.filter((cafe) => {
    if (params.wifi && !cafe.attributes.wifi) return false;
    if (params.privateRoom && !cafe.attributes.privateRoom) return false;
    if (params.nonSmoking && !cafe.attributes.nonSmoking) return false;
    if (params.parking && !cafe.attributes.parking) return false;
    if (params.petAllowed && !cafe.attributes.petAllowed) return false;
    if (params.cardAccepted && !cafe.attributes.cardAccepted) return false;
    if (params.keyword && !`${cafe.name}${cafe.stationName}${cafe.areaLabel}`.includes(params.keyword)) return false;
    return true;
  });
  return {
    cafes: filtered,
    totalCount: filtered.length,
    returnedCount: filtered.length,
    start: params.start,
    unavailable: false,
  };
};

export const getCafeByIdMock = async (id: string): Promise<Cafe | null> =>
  mockCafes.find((cafe) => cafe.id === id) ?? null;
