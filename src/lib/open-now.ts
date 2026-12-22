/**
 * 営業時間の自由形式テキストから「営業中／営業時間外」を判定する。
 *
 * データ提供元の表記例:
 *   「月～日、祝日、祝前日: 11:00～22:00 （料理L.O. 21:00 ドリンクL.O. 21:30）」
 *   「月～金: 17:00～23:00土、日、祝日: 11:30～23:00」
 *   「月、水～日、祝日: 14:00～23:30」
 *   「10:00-22:00」
 *
 * 誤表示を避けるため、確実に判定できる場合だけ true / false を返し、
 * 祝日・祝前日の扱いなど判定できない場合は null（表示しない）を返す。
 * 祝日カレンダーは持たないため、「祝日」区分の時間帯でしか営業していない
 * 可能性がある場合は null にする。
 */

export type OpenStatus = 'open' | 'closed' | null;

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

interface Interval {
  /** 適用される曜日（0=日曜）。空配列は曜日指定なし（毎日） */
  days: Array<number>;
  /** 祝日区分を含むか */
  holiday: boolean;
  /** 祝前日区分を含むか */
  dayBeforeHoliday: boolean;
  /** 開始（分） */
  start: number;
  /** 終了（分）。深夜跨ぎは1440超 */
  end: number;
}

const DAY_TOKEN = '(?:祝前日|祝日|[月火水木金土日])';
const SEGMENT_RE = new RegExp(
  `(${DAY_TOKEN}(?:\\s*[～~]\\s*${DAY_TOKEN}|\\s*[、・]\\s*${DAY_TOKEN})*)\\s*[:：]\\s*` +
    '(\\d{1,2}):(\\d{2})\\s*[～~\\-−–]\\s*(翌)?(\\d{1,2}):(\\d{2})' +
    '((?:\\s*[、／/]?\\s*\\d{1,2}:\\d{2}\\s*[～~\\-−–]\\s*(?:翌)?\\d{1,2}:\\d{2})*)',
  'g',
);
const RANGE_RE = /(\d{1,2}):(\d{2})\s*[～~\-−–]\s*(翌)?(\d{1,2}):(\d{2})/g;
const PLAIN_RANGE_RE = /^[^月火水木金土日祝]*?(\d{1,2}):(\d{2})\s*[～~\-−–]\s*(翌)?(\d{1,2}):(\d{2})/;

const toMinutes = (hour: string, minute: string, nextDay?: string): number =>
  Number(hour) * 60 + Number(minute) + (nextDay ? 1440 : 0);

const makeInterval = (
  days: Array<number>,
  holiday: boolean,
  dayBeforeHoliday: boolean,
  startH: string,
  startM: string,
  endNext: string | undefined,
  endH: string,
  endM: string,
): Interval => {
  const start = toMinutes(startH, startM);
  let end = toMinutes(endH, endM, endNext);
  // 「17:00～2:00」のように翌表記がなく終了が開始以前なら深夜跨ぎとみなす。
  if (end <= start) end += 1440;
  return { days, holiday, dayBeforeHoliday, start, end };
};

/** 「月、水～日」形式の曜日指定を曜日の配列へ展開する */
const parseDays = (spec: string): { days: Array<number>; holiday: boolean; dayBeforeHoliday: boolean } => {
  const days = new Set<number>();
  let holiday = false;
  let dayBeforeHoliday = false;
  for (const part of spec.split(/[、・]/)) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed === '祝日') {
      holiday = true;
      continue;
    }
    if (trimmed === '祝前日') {
      dayBeforeHoliday = true;
      continue;
    }
    const range = trimmed.match(/^([月火水木金土日])\s*[～~]\s*([月火水木金土日])$/);
    if (range) {
      const from = WEEKDAYS.indexOf(range[1] as (typeof WEEKDAYS)[number]);
      const to = WEEKDAYS.indexOf(range[2] as (typeof WEEKDAYS)[number]);
      // 「金～月」のような週跨ぎも展開する
      for (let i = 0; i < 7; i += 1) {
        const day = (from + i) % 7;
        days.add(day);
        if (day === to) break;
      }
      continue;
    }
    const single = WEEKDAYS.indexOf(trimmed as (typeof WEEKDAYS)[number]);
    if (single >= 0) days.add(single);
  }
  return { days: [...days], holiday, dayBeforeHoliday };
};

export const parseOpeningHours = (text: string): Array<Interval> => {
  if (!text) return [];
  if (text.includes('24時間')) {
    return [{ days: [], holiday: false, dayBeforeHoliday: false, start: 0, end: 1440 }];
  }
  // 「11:30～16:30 （料理L.O. 16:00）17:30～22:00」の2部制で夜の時間帯を
  // 取りこぼさないよう、L.O.等の括弧書きを先に除去する
  const cleaned = text.replace(/（[^）]*）/g, ' ');
  const intervals: Array<Interval> = [];
  for (const match of cleaned.matchAll(SEGMENT_RE)) {
    const { days, holiday, dayBeforeHoliday } = parseDays(match[1]);
    intervals.push(
      makeInterval(days, holiday, dayBeforeHoliday, match[2], match[3], match[4], match[5], match[6]),
    );
    // 「11:00～15:00、17:00～23:00」のような同日の続きの時間帯
    for (const cont of (match[7] ?? '').matchAll(RANGE_RE)) {
      intervals.push(
        makeInterval(days, holiday, dayBeforeHoliday, cont[1], cont[2], cont[3], cont[4], cont[5]),
      );
    }
  }
  if (intervals.length === 0) {
    // 曜日指定なしの「10:00-22:00」形式は毎日営業とみなす
    const plain = cleaned.match(PLAIN_RANGE_RE);
    if (plain) {
      intervals.push(makeInterval([], false, false, plain[1], plain[2], plain[3], plain[4], plain[5]));
    }
  }
  return intervals;
};

/**
 * 定休日テキストが曜日リスト（例: 「火」「月・水」「日、祝日」
 * 「土（第３）、日、祝日」）の場合だけ、確実に定休の曜日を返す。
 * 「祝日」「祝前日」と「第N曜日」指定は曜日としては返さない
 * （祝日カレンダー・週番号を持たないため判定に使わない）。
 * 自由文は誤判定を避けて空配列にする。
 */
export const parseClosedDays = (text: string): Array<number> => {
  if (!text) return [];
  const normalized = text.replace(/曜日/g, '').replace(/\s/g, '');
  const days: Array<number> = [];
  // 「第２・第３」の・で割らないよう、括弧内は区切らない
  const tokens = normalized
    .split('、')
    .flatMap((part) => (part.includes('（') ? [part] : part.split('・')));
  for (const token of tokens) {
    if (/^[月火水木金土日]$/.test(token)) {
      days.push(WEEKDAYS.indexOf(token as (typeof WEEKDAYS)[number]));
    } else if (
      token === '祝日' ||
      token === '祝前日' ||
      /^[月火水木金土日]（第[０-９0-9]+(?:・第[０-９0-9]+)*）$/.test(token)
    ) {
      // 曜日としては確定できないため読み飛ばす
    } else {
      return [];
    }
  }
  return days;
};

/**
 * @param weekday 0=日曜〜6=土曜（日本時間）
 * @param minutes 0時からの分（日本時間）
 */
export const judgeOpenStatus = (
  openingHours: string,
  closedDays: string,
  weekday: number,
  minutes: number,
): OpenStatus => {
  const intervals = parseOpeningHours(openingHours);
  if (intervals.length === 0) return null;

  const appliesOn = (interval: Interval, day: number): boolean =>
    // 曜日が空でも祝日・祝前日だけの区分は毎日営業ではない
    (interval.days.length === 0 && !interval.holiday && !interval.dayBeforeHoliday) ||
    interval.days.includes(day);

  const yesterday = (weekday + 6) % 7;
  const closedWeekdays = parseClosedDays(closedDays);
  // 前日から深夜跨ぎで続いている時間帯は、今日が定休日でも営業中
  for (const interval of intervals) {
    if (
      appliesOn(interval, yesterday) &&
      !closedWeekdays.includes(yesterday) &&
      minutes + 1440 >= interval.start &&
      minutes + 1440 < interval.end
    ) {
      return 'open';
    }
  }
  // 定休日が曜日で明示されていれば、営業時間表記にその曜日が含まれていても営業時間外
  if (closedWeekdays.includes(weekday)) return 'closed';
  // 当日の時間帯に入っていれば営業中
  for (const interval of intervals) {
    if (appliesOn(interval, weekday) && minutes >= interval.start && minutes < interval.end) {
      return 'open';
    }
  }

  // 祝日・祝前日区分の時間帯に入っている場合は、今日が祝日か分からないため判定しない
  for (const interval of intervals) {
    if (
      (interval.holiday || interval.dayBeforeHoliday) &&
      minutes >= interval.start &&
      minutes < interval.end
    ) {
      return null;
    }
  }

  // 当日に適用される時間帯があるのに範囲外なら営業時間外
  if (intervals.some((interval) => appliesOn(interval, weekday))) return 'closed';

  // 当日の時間帯がなく、祝日区分だけが存在する場合は判定しない
  if (intervals.some((interval) => interval.holiday || interval.dayBeforeHoliday)) return null;

  return 'closed';
};

/** 現在の日本時間（曜日と0時からの分）を返す */
export const nowInTokyo = (date: Date = new Date()): { weekday: number; minutes: number } => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string): string => parts.find((part) => part.type === type)?.value ?? '';
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { weekday, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
};

export const currentOpenStatus = (
  openingHours: string,
  closedDays: string,
  date: Date = new Date(),
): OpenStatus => {
  const { weekday, minutes } = nowInTokyo(date);
  if (weekday < 0) return null;
  return judgeOpenStatus(openingHours, closedDays, weekday, minutes);
};

/**
 * 「営業中だけ表示」絞り込み。
 * 営業中と判定できた店舗だけを残し、営業時間外・判定不能の店舗は除外する。
 */
export const filterOpenNow = <T extends { openingHours: string; closedDays: string }>(
  cafes: Array<T>,
  date: Date = new Date(),
): Array<T> =>
  cafes.filter((cafe) => currentOpenStatus(cafe.openingHours, cafe.closedDays, date) === 'open');
