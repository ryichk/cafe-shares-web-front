import type { Cafe, CafeSearchParams, CafeSearchResult } from './types';

/**
 * プレビュー・開発用のモック provider。
 * 環境変数 CAFE_DATA_PROVIDER=mock のときだけ使われる。本番では使わない。
 */
const mockCafes: Array<Cafe> = [
  {
    id: 'mock-1',
    name: 'サンプルカフェ 恵比寿',
    catchCopy: 'Wi-Fiと電源のある、作業向きの落ち着いたカフェ',
    genreLabel: 'カフェ / コーヒー',
    areaLabel: '東京都 恵比寿',
    imageUrl: '/cafe-shares.png',
    address: '東京都渋谷区恵比寿（サンプル）',
    stationName: '恵比寿',
    latitude: 35.6467,
    longitude: 139.7101,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1000円',
    attributes: { wifi: true, privateRoom: false, nonSmoking: true, parking: false, petAllowed: false, cardAccepted: true },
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
    imageUrl: '/cafe-shares.png',
    address: '東京都渋谷区（サンプル）',
    stationName: '渋谷',
    latitude: 35.6595,
    longitude: 139.7005,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1500円',
    attributes: { wifi: true, privateRoom: true, nonSmoking: true, parking: false, petAllowed: false, cardAccepted: true },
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
    imageUrl: '/cafe-shares.png',
    address: '東京都新宿区（サンプル）',
    stationName: '新宿',
    latitude: 35.6909,
    longitude: 139.7003,
    externalUrl: 'https://www.hotpepper.jp/',
    budgetLabel: '1200円',
    attributes: { wifi: false, privateRoom: false, nonSmoking: false, parking: true, petAllowed: true, cardAccepted: false },
    details: [
      { label: 'アクセス', value: '新宿駅から徒歩7分（サンプル）' },
      { label: 'ペット', value: '可' },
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
    if (params.keyword && !cafe.name.includes(params.keyword)) return false;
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
