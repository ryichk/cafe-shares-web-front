import '@jest/globals';

import { cafeDetailDescription, cafeDetailTitle } from '../src/lib/cafe-meta';
import type { Cafe } from '../src/lib/cafes/types';

const baseCafe: Cafe = {
  id: 'J000000001',
  name: 'テストカフェ',
  catchCopy: '静かに過ごせる店です。',
  genreLabel: 'カフェ',
  areaLabel: '恵比寿',
  imageUrl: 'https://example.com/image.jpg',
  address: '東京都渋谷区恵比寿1-1-1',
  stationName: '恵比寿',
  latitude: 35.6,
  longitude: 139.7,
  externalUrl: 'https://example.com/',
  budgetLabel: '1000円',
  attributes: {
    wifi: true,
    privateRoom: false,
    nonSmoking: true,
    parking: null,
    petAllowed: null,
    cardAccepted: true,
  },
  openingHours: '10:00-22:00',
  closedDays: '',
  details: [],
};

describe('cafeDetailTitle', () => {
  test('店名・エリア・条件を前面に出す', () => {
    expect(cafeDetailTitle(baseCafe)).toBe(
      'テストカフェ（恵比寿）｜Wi-Fi・禁煙のカフェ | Cafe Shares',
    );
  });

  test('条件が無ければエリアだけ出す', () => {
    const cafe = {
      ...baseCafe,
      attributes: { ...baseCafe.attributes, wifi: false, nonSmoking: null },
    };
    expect(cafeDetailTitle(cafe)).toBe('テストカフェ（恵比寿） | Cafe Shares');
  });

  test('エリアが無くても破綻しない', () => {
    const cafe = { ...baseCafe, areaLabel: '' };
    expect(cafeDetailTitle(cafe)).toBe('テストカフェ｜Wi-Fi・禁煙のカフェ | Cafe Shares');
  });
});

describe('cafeDetailDescription', () => {
  test('エリア・駅・条件・予算を含む', () => {
    const description = cafeDetailDescription(baseCafe);
    expect(description).toContain('テストカフェ（恵比寿・恵比寿駅）');
    expect(description).toContain('Wi-Fi・禁煙に対応したカフェです。');
    expect(description).toContain('予算の目安は1000円。');
  });

  test('情報が欠けても破綻しない', () => {
    const cafe = {
      ...baseCafe,
      areaLabel: '',
      stationName: '',
      budgetLabel: '',
      catchCopy: '',
      attributes: {
        wifi: null,
        privateRoom: null,
        nonSmoking: null,
        parking: null,
        petAllowed: null,
        cardAccepted: null,
      },
    };
    expect(cafeDetailDescription(cafe)).toBe(
      'テストカフェはカフェです。営業時間・住所・予約情報はこちら。',
    );
  });
});
