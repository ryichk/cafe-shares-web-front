import { mapHotpepperShop, searchCafes } from '../../src/lib/cafes/hotpepper';
import type { CafeSearchParams } from '../../src/lib/cafes/types';
import { parseSearchParams, serializeSearchParams } from '../../src/lib/cafes/search-params';

describe('hotpepper provider mapping', () => {
  test('maps a shop to the own Cafe type without leaking provider fields', () => {
    const cafe = mapHotpepperShop({
      id: 'J000000001',
      name: 'テストカフェ',
      address: '東京都渋谷区',
      station_name: '恵比寿',
      large_area: { name: '東京都' },
      middle_area: { name: '恵比寿' },
      lat: 35.646,
      lng: 139.71,
      genre: { name: 'カフェ' },
      sub_genre: { name: 'コーヒー' },
      budget: { average: '1000円' },
      budget_memo: '',
      catch: '落ち着いた店内',
      capacity: 20,
      party_capacity: 10,
      wedding: '',
      charter: '',
      access: '恵比寿駅から徒歩5分',
      urls: { pc: 'https://www.hotpepper.jp/strJ000000001/' },
      photo: { pc: { l: 'https://imgfp.hotp.jp/example.jpg' } },
      open: '10:00-22:00',
      midnight: '',
      close: '不定休',
      wifi: 'あり',
      private_room: 'なし',
      horigotatsu: '',
      tatami: '',
      card: '可',
      non_smoking: '禁煙',
      parking: 'なし',
      english: '',
      pet: '不可',
      child: '',
      lunch: '',
      course: '',
      free_drink: '',
      free_food: '',
      barrier_free: '',
      shop_detail_memo: '',
      other_memo: '',
    } as never);
    expect(cafe.id).toBe('J000000001');
    expect(cafe.genreLabel).toBe('カフェ / コーヒー');
    expect(cafe.areaLabel).toBe('東京都 恵比寿');
    expect(cafe.externalUrl).toContain('hotpepper.jp');
    expect(cafe.details.some((d) => d.label === 'Wifi' && d.value === 'あり')).toBe(true);
    expect(cafe).not.toHaveProperty('large_area');
    // 「不可」は「可」を含むが、ペット可バッジを出してはいけない。
    expect(cafe.attributes.petAllowed).toBe(false);
    expect(cafe.attributes.wifi).toBe(true);
    expect(cafe.attributes.privateRoom).toBe(false);
    expect(cafe.attributes.cardAccepted).toBe(true);
    expect(cafe.attributes.nonSmoking).toBe(true);
  });
});

describe('search params', () => {
  test('round-trips through the URL representation', () => {
    const params = parseSearchParams('start=11&largeArea=Z011&keyword=test&wifi=1&order=1');
    expect(params.start).toBe(11);
    expect(params.wifi).toBe(true);
    expect(params.sortOrder).toBe('name');
    const reparsed = parseSearchParams(serializeSearchParams(params));
    expect(reparsed).toEqual(params);
  });
});

describe('searchCafes page size', () => {
  const baseParams: CafeSearchParams = {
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

  test('fetches 30 at a time only when filtering by open now', async () => {
    const originalKey = process.env.API_KEY;
    const originalFetch = global.fetch;
    process.env.API_KEY = 'test-key';
    const urls: Array<string> = [];
    global.fetch = (async (input: RequestInfo | URL) => {
      urls.push(String(input));
      return {
        ok: true,
        json: async () => ({
          results: { results_available: 0, results_returned: 0, results_start: 1, shop: [] },
        }),
      } as Response;
    }) as typeof fetch;
    try {
      await searchCafes(baseParams);
      await searchCafes({ ...baseParams, openNow: true });
    } finally {
      global.fetch = originalFetch;
      if (originalKey === undefined) delete process.env.API_KEY;
      else process.env.API_KEY = originalKey;
    }
    expect(new URL(urls[0]).searchParams.get('count')).toBe('10');
    expect(new URL(urls[1]).searchParams.get('count')).toBe('30');
  });
});
