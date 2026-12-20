import type { CafeSearchParams } from '../lib/cafes/types';
import { defaultSearchParams } from '../lib/cafes/search-params';

/**
 * エリア別ページ（/area/<slug> と /area/<slug>/<condition>）の定義。
 *
 * 検索ページ（/search/...）は条件の組み合わせが無限にあるため robots.txt で
 * インデックス対象外にしている。代わりに、主要エリア×主要条件だけを
 * 固定URLの入口ページとして用意し、sitemap.xml に載せる。
 *
 * 店舗データ自体は静的生成して焼き込まず、通常の検索と同じくSSRで
 * その都度取得して表示する（提供元規約の複製保存禁止に触れないため）。
 * ここに書く紹介文は自前の文章のみ。
 */

export interface AreaPage {
  slug: string;
  /** 表示名（例: 恵比寿） */
  name: string;
  /** 検索キーワードとして渡す駅名・地名 */
  keyword: string;
  /** largeAreas のコード（現在は東京都のみ） */
  areaCode: string;
  /** エリア紹介文（自前の文章） */
  intro: string;
}

export const areaPages: Array<AreaPage> = [
  {
    slug: 'ebisu',
    name: '恵比寿',
    keyword: '恵比寿',
    areaCode: 'Z011',
    intro:
      '恵比寿は落ち着いた雰囲気のカフェが多く、作業や打ち合わせ、休日のゆったりした時間のどれにも使いやすいエリアです。駅周辺から恵比寿ガーデンプレイス方面まで、条件で絞り込んで探せます。',
  },
  {
    slug: 'shibuya',
    name: '渋谷',
    keyword: '渋谷',
    areaCode: 'Z011',
    intro:
      '渋谷は店舗数が多く、作業向きのカフェからスイーツ中心の店まで幅広く選べます。駅周辺は混み合いやすいため、営業中表示や条件の絞り込みで今入れる店を探すのがおすすめです。',
  },
  {
    slug: 'shinjuku',
    name: '新宿',
    keyword: '新宿',
    areaCode: 'Z011',
    intro:
      '新宿は東口・西口・南口で雰囲気が変わり、打ち合わせに使える個室のあるカフェも多いエリアです。待ち合わせや作業の場所探しに、条件で絞り込んでご利用ください。',
  },
  {
    slug: 'ikebukuro',
    name: '池袋',
    keyword: '池袋',
    areaCode: 'Z011',
    intro:
      '池袋は駅直結の商業施設内から路地の喫茶店まで選択肢が豊富です。買い物の合間の休憩や、腰を据えて作業したいときに条件で探せます。',
  },
  {
    slug: 'ginza',
    name: '銀座',
    keyword: '銀座',
    areaCode: 'Z011',
    intro:
      '銀座は老舗喫茶店からモダンなカフェまで、少し特別な時間を過ごせる店が揃うエリアです。有楽町・日比谷方面も含めて、目的に合う一軒を探せます。',
  },
  {
    slug: 'tokyo',
    name: '東京・丸の内',
    keyword: '丸の内',
    areaCode: 'Z011',
    intro:
      '東京駅・丸の内周辺は、ビジネス利用に適した落ち着いたカフェが多いエリアです。打ち合わせや新幹線までの待ち時間など、短時間でも使いやすい店を探せます。',
  },
  {
    slug: 'shinagawa',
    name: '品川',
    keyword: '品川',
    areaCode: 'Z011',
    intro:
      '品川は乗り換えや出張の合間に使いやすいカフェが駅周辺に集まっています。短い滞在でも入りやすい店を、営業中表示と条件で絞り込めます。',
  },
  {
    slug: 'ueno',
    name: '上野',
    keyword: '上野',
    areaCode: 'Z011',
    intro:
      '上野は美術館や動物園の前後に寄れるカフェや、昔ながらの喫茶店が残るエリアです。散策の休憩に使える店を条件で探せます。',
  },
  {
    slug: 'asakusa',
    name: '浅草',
    keyword: '浅草',
    areaCode: 'Z011',
    intro:
      '浅草は観光の合間に立ち寄れるカフェや甘味処が多く、蔵前方面まで足を伸ばすとロースタリー系の店も見つかります。散策途中の休憩先探しにどうぞ。',
  },
  {
    slug: 'kichijoji',
    name: '吉祥寺',
    keyword: '吉祥寺',
    areaCode: 'Z011',
    intro:
      '吉祥寺は井の頭公園の緑に近く、のんびり過ごせるカフェが多いエリアです。休日の散策や作業場所として、条件に合う店を探せます。',
  },
  {
    slug: 'shimokitazawa',
    name: '下北沢',
    keyword: '下北沢',
    areaCode: 'Z011',
    intro:
      '下北沢は個性的なカフェや喫茶店が路地に点在するエリアです。古着屋巡りの合間や、静かに過ごしたいときに条件で絞り込んで探せます。',
  },
  {
    slug: 'nakameguro',
    name: '中目黒',
    keyword: '中目黒',
    areaCode: 'Z011',
    intro:
      '中目黒は目黒川沿いを中心に、おしゃれで落ち着いたカフェが多いエリアです。ペットと一緒に入れる店や、作業向きの店も条件で探せます。',
  },
  {
    slug: 'daikanyama',
    name: '代官山',
    keyword: '代官山',
    areaCode: 'Z011',
    intro:
      '代官山は蔦屋書店周辺をはじめ、ゆったりした時間を過ごせるカフェが揃うエリアです。読書や打ち合わせなど、目的に合わせて探せます。',
  },
  {
    slug: 'jiyugaoka',
    name: '自由が丘',
    keyword: '自由が丘',
    areaCode: 'Z011',
    intro:
      '自由が丘はスイーツの店やテラス席のあるカフェが多く、休日の散策と相性の良いエリアです。ペット可の店も含めて条件で絞り込めます。',
  },
  {
    slug: 'koenji',
    name: '高円寺',
    keyword: '高円寺',
    areaCode: 'Z011',
    intro:
      '高円寺は昔ながらの喫茶店から深夜まで開いている店まで、個性豊かなカフェが集まるエリアです。営業中表示で今開いている店も探せます。',
  },
  {
    slug: 'nakano',
    name: '中野',
    keyword: '中野',
    areaCode: 'Z011',
    intro:
      '中野は駅周辺に日常使いしやすいカフェが多く、作業や待ち合わせに便利なエリアです。ブロードウェイ方面も含めて条件で探せます。',
  },
  {
    slug: 'akihabara',
    name: '秋葉原',
    keyword: '秋葉原',
    areaCode: 'Z011',
    intro:
      '秋葉原は買い物の合間に休めるカフェや、作業向きの店が駅周辺に集まっています。Wi-Fiのある店を中心に条件で絞り込めます。',
  },
  {
    slug: 'roppongi',
    name: '六本木',
    keyword: '六本木',
    areaCode: 'Z011',
    intro:
      '六本木は美術館やミッドタウン周辺に、打ち合わせにも使えるカフェが多いエリアです。夜遅くまで開いている店も営業中表示で探せます。',
  },
  {
    slug: 'harajuku',
    name: '原宿・表参道',
    keyword: '表参道',
    areaCode: 'Z011',
    intro:
      '原宿・表参道は話題のカフェが集まるエリアで、休日は混み合いやすいのが特徴です。営業中表示や条件の絞り込みで、入れる店を探しやすくしています。',
  },
  {
    slug: 'kagurazaka',
    name: '神楽坂',
    keyword: '神楽坂',
    areaCode: 'Z011',
    intro:
      '神楽坂は石畳の路地に落ち着いたカフェが点在する、大人の散策向きエリアです。静かに過ごせる店を条件で探せます。',
  },
];

export interface AreaCondition {
  slug: string;
  /** 見出し用（例: Wi-Fiのある） */
  headingLabel: string;
  /** リンク・チップ用（例: Wi-Fi） */
  label: string;
  /** CafeSearchParams のフラグ名 */
  paramKey: 'wifi' | 'privateRoom' | 'nonSmoking' | 'petAllowed';
  /** 条件ページの説明文（エリア名を差し込んで使う） */
  description: (areaName: string) => string;
}

export const areaConditions: Array<AreaCondition> = [
  {
    slug: 'wifi',
    headingLabel: 'Wi-Fiのある',
    label: 'Wi-Fi',
    paramKey: 'wifi',
    description: (areaName) =>
      `${areaName}でWi-Fiが使えるカフェをまとめました。作業やオンライン会議、勉強の場所探しに。営業中だけの絞り込みもできます。`,
  },
  {
    slug: 'private-room',
    headingLabel: '個室のある',
    label: '個室',
    paramKey: 'privateRoom',
    description: (areaName) =>
      `${areaName}で個室のあるカフェをまとめました。打ち合わせや面談、周りを気にせず話したいときに。`,
  },
  {
    slug: 'non-smoking',
    headingLabel: '禁煙の',
    label: '禁煙',
    paramKey: 'nonSmoking',
    description: (areaName) =>
      `${areaName}の禁煙カフェをまとめました。煙を気にせずゆっくり過ごしたいときに。`,
  },
  {
    slug: 'pet',
    headingLabel: 'ペット可の',
    label: 'ペット可',
    paramKey: 'petAllowed',
    description: (areaName) =>
      `${areaName}でペット同伴できるカフェをまとめました。愛犬との散歩の合間の休憩に。条件は店舗により異なるため、来店前に店舗へご確認ください。`,
  },
];

export const getAreaPage = (slug: string): AreaPage | undefined =>
  areaPages.find((area) => area.slug === slug);

export const getAreaCondition = (slug: string): AreaCondition | undefined =>
  areaConditions.find((condition) => condition.slug === slug);

/** エリアページ表示用の検索条件を組み立てる */
export const areaSearchParams = (
  area: AreaPage,
  condition?: AreaCondition,
): CafeSearchParams => ({
  ...defaultSearchParams,
  areaCode: area.areaCode,
  keyword: area.keyword,
  ...(condition ? { [condition.paramKey]: true } : {}),
});

export const areaPagePath = (area: AreaPage, condition?: AreaCondition): string =>
  condition ? `/area/${area.slug}/${condition.slug}` : `/area/${area.slug}`;

/** sitemap.xml に載せるエリアページURL一覧（トップ含む） */
export const sitemapPaths = (): Array<string> => [
  '/',
  ...areaPages.flatMap((area) => [
    areaPagePath(area),
    ...areaConditions.map((condition) => areaPagePath(area, condition)),
  ]),
];
