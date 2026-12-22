import {
  filterOpenNow,
  judgeOpenStatus,
  parseClosedDays,
  parseOpeningHours,
} from '../src/lib/open-now';

// 曜日: 0=日, 1=月, 2=火, 3=水, 4=木, 5=金, 6=土
const at = (hour: number, minute = 0): number => hour * 60 + minute;

describe('judgeOpenStatus', () => {
  test('通常営業: 曜日範囲と時間帯の内外', () => {
    const hours = '月～日、祝日、祝前日: 11:00～22:00 （料理L.O. 21:00 ドリンクL.O. 21:30）';
    expect(judgeOpenStatus(hours, 'なし', 1, at(12))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 0, at(21, 59))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 1, at(10))).toBe('closed');
    expect(judgeOpenStatus(hours, 'なし', 1, at(22))).toBe('closed');
  });

  test('曜日ごとに時間が違う場合', () => {
    const hours = '月～金: 17:00～23:00土、日、祝日: 11:30～23:00';
    // 月曜昼は祝日なら営業している可能性があるため判定しない
    expect(judgeOpenStatus(hours, 'なし', 1, at(12))).toBeNull();
    expect(judgeOpenStatus(hours, 'なし', 1, at(10))).toBe('closed');
    expect(judgeOpenStatus(hours, 'なし', 6, at(12))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 0, at(18))).toBe('open');
  });

  test('深夜跨ぎ: 翌表記あり', () => {
    const hours = '月～日、祝日、祝前日: 13:00～翌5:00 （料理L.O. 翌4:00 ドリンクL.O. 翌4:30）';
    expect(judgeOpenStatus(hours, 'なし', 2, at(3))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 2, at(6))).toBe('closed');
    expect(judgeOpenStatus(hours, 'なし', 2, at(23))).toBe('open');
  });

  test('深夜跨ぎ: 翌表記なし・前日分の引き継ぎ', () => {
    const hours = '金: 17:00～2:00';
    expect(judgeOpenStatus(hours, 'なし', 5, at(23))).toBe('open');
    // 土曜の深夜1時は金曜営業の続き
    expect(judgeOpenStatus(hours, 'なし', 6, at(1))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 6, at(3))).toBe('closed');
  });

  test('定休日: 曜日で明示されている場合', () => {
    const hours = '月、水～日、祝日、祝前日: 14:00～23:30';
    expect(judgeOpenStatus(hours, '火', 2, at(15))).toBe('closed');
    expect(judgeOpenStatus(hours, '火', 3, at(15))).toBe('open');
  });

  test('祝日区分だけの時間帯は判定しない', () => {
    const hours = '火～木、祝日: 11:00～18:00金～日: 11:00～20:00';
    // 月曜は定休日明示がなければ祝日の可能性を排除できない
    expect(judgeOpenStatus(hours, '月', 1, at(12))).toBe('closed');
    expect(judgeOpenStatus(hours, '', 1, at(12))).toBeNull();
  });

  test('同日に複数時間帯（中休み）', () => {
    const hours = '月～金: 11:00～15:00、17:00～23:00';
    expect(judgeOpenStatus(hours, 'なし', 1, at(12))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 1, at(16))).toBe('closed');
    expect(judgeOpenStatus(hours, 'なし', 1, at(18))).toBe('open');
  });

  test('2部制: L.O.括弧の後の夜の時間帯', () => {
    const hours =
      '月～木: 11:30～16:30 （料理L.O. 16:00 ドリンクL.O. 16:00）17:30～22:00 （料理L.O. 21:30 ドリンクL.O. 21:30）金: 11:30～16:30 （料理L.O. 16:00）17:30～23:00';
    expect(judgeOpenStatus(hours, 'なし', 1, at(12))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 1, at(17))).toBe('closed');
    expect(judgeOpenStatus(hours, 'なし', 1, at(19))).toBe('open');
    expect(judgeOpenStatus(hours, 'なし', 5, at(22, 30))).toBe('open');
  });

  test('2部制: 区切りなしで連結された時間帯', () => {
    const hours = '月～金: 07:00～17:2917:30～23:00 （料理L.O. 22:00）';
    expect(judgeOpenStatus(hours, 'なし', 1, at(19))).toBe('open');
  });

  test('祝日だけの区分は毎日営業扱いにしない', () => {
    const hours = '月～金: 11:00～15:00祝日: 11:00～22:00';
    // 平日夜は祝日なら営業している可能性があるため判定しない
    expect(judgeOpenStatus(hours, 'なし', 1, at(19))).toBeNull();
    expect(judgeOpenStatus(hours, 'なし', 1, at(12))).toBe('open');
    // 土曜は祝日区分しかないため判定しない
    expect(judgeOpenStatus(hours, 'なし', 6, at(12))).toBeNull();
  });

  test('定休日は営業時間表記に曜日が含まれていても営業時間外', () => {
    const hours = '月～日: 11:00～22:00';
    expect(judgeOpenStatus(hours, '火', 2, at(12))).toBe('closed');
    expect(judgeOpenStatus(hours, '火', 1, at(12))).toBe('open');
  });

  test('曜日指定なしは毎日営業', () => {
    expect(judgeOpenStatus('10:00-22:00（サンプル）', 'なし', 0, at(12))).toBe('open');
    expect(judgeOpenStatus('10:00-22:00（サンプル）', 'なし', 0, at(23))).toBe('closed');
  });

  test('24時間営業', () => {
    expect(judgeOpenStatus('24時間営業', 'なし', 3, at(3))).toBe('open');
  });

  test('判定不能なテキストは null', () => {
    expect(judgeOpenStatus('', '', 1, at(12))).toBeNull();
    expect(judgeOpenStatus('営業時間は店舗へお問い合わせください', '', 1, at(12))).toBeNull();
  });
});

describe('parse helpers', () => {
  test('parseOpeningHours: 連結された区分を分ける', () => {
    const intervals = parseOpeningHours(
      '月～金: 12:00～翌4:30土: 14:00～翌4:30日、祝日: 14:00～翌0:00',
    );
    expect(intervals).toHaveLength(3);
    expect(intervals[2].end).toBe(1440);
  });

  test('parseClosedDays: 曜日表記だけを受け付ける', () => {
    expect(parseClosedDays('火')).toEqual([2]);
    expect(parseClosedDays('月曜日')).toEqual([1]);
    expect(parseClosedDays('なし')).toEqual([]);
    expect(parseClosedDays('不定休（年末年始お休みあり）')).toEqual([]);
    expect(parseClosedDays('年末年始（12/31～1/1）はお休みです。')).toEqual([]);
  });

  test('parseClosedDays: 祝日・祝前日・第N曜日を含むリストから確実な曜日だけ返す', () => {
    // 本番データで実際に現れる表記（2026-12-22、51エリア495店舗中20店舗）
    expect(parseClosedDays('日、祝日')).toEqual([0]);
    expect(parseClosedDays('土、日、祝日')).toEqual([6, 0]);
    expect(parseClosedDays('月、火、水、木、金、日、祝日、祝前日')).toEqual([1, 2, 3, 4, 5, 0]);
    expect(parseClosedDays('土（第３）、日、祝日')).toEqual([0]);
    expect(parseClosedDays('土（第２・第３）、日、祝日')).toEqual([0]);
    expect(parseClosedDays('月（第３）、日')).toEqual([0]);
    expect(parseClosedDays('祝日やその他特別休業によって変化します。')).toEqual([]);
  });

  test('定休日「日、祝日」は祝前日区分があっても日曜は営業時間外と判定する', () => {
    // 本番店舗の実表記。従来は定休日が読めず、日曜は判定不能（null）だった
    const hours = '月～土、祝前日: 11:00～15:00 （料理L.O. 14:00 ドリンクL.O. 14:00）';
    expect(judgeOpenStatus(hours, '日、祝日', 0, at(12))).toBe('closed');
    expect(judgeOpenStatus(hours, '日、祝日', 1, at(12))).toBe('open');
  });
});

describe('filterOpenNow', () => {
  // 2026-12-21（月）12:00 JST = 03:00 UTC
  const mondayNoonJst = new Date('2026-12-21T03:00:00Z');
  const cafes = [
    { id: 'open', openingHours: '月～日: 11:00～22:00', closedDays: 'なし' },
    { id: 'closed', openingHours: '月～日: 17:00～23:00', closedDays: 'なし' },
    { id: 'unknown', openingHours: '', closedDays: '' },
    { id: 'holiday-only', openingHours: '祝日: 11:00～22:00', closedDays: 'なし' },
    { id: 'closed-day', openingHours: '月～日: 11:00～22:00', closedDays: '月' },
  ];

  test('営業中と判定できた店舗だけ残し、営業時間外・判定不能・定休日は除外する', () => {
    expect(filterOpenNow(cafes, mondayNoonJst).map((cafe) => cafe.id)).toEqual(['open']);
  });

  test('営業中の店舗がなければ空になる', () => {
    // 2026-12-21（月）04:00 JST = 前日19:00 UTC
    const mondayEarlyJst = new Date('2026-12-20T19:00:00Z');
    expect(filterOpenNow(cafes, mondayEarlyJst)).toEqual([]);
  });
});
