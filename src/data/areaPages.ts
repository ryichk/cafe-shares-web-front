import type { CafeSearchParams } from '../lib/cafes/types';
import { defaultSearchParams } from '../lib/cafes/search-params';
import { areaGuidePath, getAreaGuide } from './areaGuides';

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
  /** largeAreas のコード（都道府県） */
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
  {
    slug: 'umeda',
    name: '梅田',
    keyword: '梅田',
    areaCode: 'Z023',
    intro:
      '梅田は大阪駅周辺にカフェが集まるエリアで、買い物や乗り換えの合間に使いやすい店が多いのが特徴です。作業向きからゆっくり過ごせる店まで、条件で絞り込んで探せます。',
  },
  {
    slug: 'namba',
    name: '難波',
    keyword: '難波',
    areaCode: 'Z023',
    intro:
      '難波は道頓堀や商店街周辺にカフェや喫茶店が点在するエリアです。観光や買い物の休憩に、営業中表示で今入れる店も探せます。',
  },
  {
    slug: 'shinsaibashi',
    name: '心斎橋',
    keyword: '心斎橋',
    areaCode: 'Z023',
    intro:
      '心斎橋は買い物客でにぎわうエリアで、おしゃれなカフェから老舗喫茶店まで選べます。混み合いやすい時間帯は条件の絞り込みが便利です。',
  },
  {
    slug: 'tennoji',
    name: '天王寺',
    keyword: '天王寺',
    areaCode: 'Z023',
    intro:
      '天王寺はあべのハルカスやてんしば周辺に、休憩や待ち合わせに使いやすいカフェが多いエリアです。動物園や美術館の前後にもどうぞ。',
  },
  {
    slug: 'kyobashi-osaka',
    name: '京橋（大阪）',
    keyword: '京橋',
    areaCode: 'Z023',
    intro:
      '京橋は乗り換え客が多く、短時間でも入りやすいカフェが駅周辺に集まっています。営業中表示と条件で絞り込めます。',
  },
  {
    slug: 'horie',
    name: '堀江',
    keyword: '堀江',
    areaCode: 'Z023',
    intro:
      '堀江は家具やアパレルの店に囲まれた、おしゃれなカフェが多いエリアです。散策の合間にゆっくり過ごせる店を探せます。',
  },
  {
    slug: 'nagoya-station',
    name: '名古屋駅',
    keyword: '名駅',
    areaCode: 'Z033',
    intro:
      '名古屋駅周辺は出張や乗り換えの合間に使いやすいカフェが多いエリアです。モーニング文化の名古屋らしく、朝から開いている店も探せます。',
  },
  {
    slug: 'sakae',
    name: '栄',
    keyword: '栄',
    areaCode: 'Z033',
    intro:
      '栄は名古屋の中心部で、買い物や打ち合わせに使えるカフェが豊富なエリアです。久屋大通方面も含めて条件で絞り込めます。',
  },
  {
    slug: 'osu',
    name: '大須',
    keyword: '大須',
    areaCode: 'Z033',
    intro:
      '大須は商店街に個性的なカフェや喫茶店が集まるエリアです。食べ歩きの合間の休憩先を条件で探せます。',
  },
  {
    slug: 'tenjin',
    name: '天神',
    keyword: '天神',
    areaCode: 'Z091',
    intro:
      '天神は福岡の中心部で、買い物や仕事の合間に使えるカフェが多いエリアです。作業向きの店も条件で絞り込めます。',
  },
  {
    slug: 'hakata',
    name: '博多',
    keyword: '博多',
    areaCode: 'Z091',
    intro:
      '博多駅周辺は出張や観光の拠点に使いやすいカフェが集まっています。短い滞在でも入りやすい店を営業中表示で探せます。',
  },
  {
    slug: 'daimyo',
    name: '大名',
    keyword: '大名',
    areaCode: 'Z091',
    intro:
      '大名は個性的なカフェやショップが集まる、福岡でも人気のエリアです。散策の合間にゆっくり過ごせる店を探せます。',
  },
  {
    slug: 'yakuin',
    name: '薬院',
    keyword: '薬院',
    areaCode: 'Z091',
    intro:
      '薬院は落ち着いた雰囲気のカフェが多いエリアで、作業や読書にも使いやすい店が見つかります。条件で絞り込んで探せます。',
  },
  {
    slug: 'kawaramachi',
    name: '河原町',
    keyword: '河原町',
    areaCode: 'Z022',
    intro:
      '河原町は京都の中心部で、買い物や観光の合間に寄れるカフェが多いエリアです。町家を改装した店など、京都らしい一軒も探せます。',
  },
  {
    slug: 'karasuma',
    name: '烏丸',
    keyword: '烏丸',
    areaCode: 'Z022',
    intro:
      '烏丸はビジネス街に近く、打ち合わせや作業に使いやすいカフェが多いエリアです。条件で絞り込んで探せます。',
  },
  {
    slug: 'gion',
    name: '祇園',
    keyword: '祇園',
    areaCode: 'Z022',
    intro:
      '祇園は花見小路周辺に、京都らしい雰囲気のカフェや甘味処が点在するエリアです。散策の休憩先探しにどうぞ。',
  },
  {
    slug: 'arashiyama',
    name: '嵐山',
    keyword: '嵐山',
    areaCode: 'Z022',
    intro:
      '嵐山は観光の合間に立ち寄れるカフェが多く、渡月橋周辺でひと息つける店が見つかります。混み合う時期は営業中表示が便利です。',
  },
  {
    slug: 'yokohama',
    name: '横浜',
    keyword: '横浜',
    areaCode: 'Z012',
    intro:
      '横浜駅周辺は買い物や乗り換えの合間に使いやすいカフェが豊富なエリアです。条件で絞り込んで目的の店を探せます。',
  },
  {
    slug: 'minatomirai',
    name: 'みなとみらい',
    keyword: 'みなとみらい',
    areaCode: 'Z012',
    intro:
      'みなとみらいは海沿いの景色を楽しめるカフェが多いエリアです。デートや散策の休憩に、条件に合う店を探せます。',
  },
  {
    slug: 'yokohama-motomachi',
    name: '元町（横浜）',
    keyword: '元町',
    areaCode: 'Z012',
    intro:
      '横浜・元町は商店街に落ち着いたカフェや老舗店が並ぶエリアです。中華街方面も含めて散策の休憩先を探せます。',
  },
  {
    slug: 'kamakura',
    name: '鎌倉',
    keyword: '鎌倉',
    areaCode: 'Z012',
    intro:
      '鎌倉は寺社巡りの合間に寄れるカフェや甘味処が多いエリアです。小町通り周辺を中心に、条件で絞り込んで探せます。',
  },
  {
    slug: 'sannomiya',
    name: '三宮',
    keyword: '三宮',
    areaCode: 'Z024',
    intro:
      '三宮は神戸の中心部で、買い物や待ち合わせに使えるカフェが多いエリアです。作業向きの店も条件で探せます。',
  },
  {
    slug: 'kobe-motomachi',
    name: '元町（神戸）',
    keyword: '元町',
    areaCode: 'Z024',
    intro:
      '神戸・元町は南京町や商店街周辺にカフェが点在するエリアです。散策の合間にゆっくり過ごせる店を探せます。',
  },
  {
    slug: 'sapporo',
    name: '札幌',
    keyword: '札幌',
    areaCode: 'Z041',
    intro:
      '札幌駅周辺は出張や観光の合間に使いやすいカフェが多いエリアです。寒い季節でも入りやすい店を営業中表示で探せます。',
  },
  {
    slug: 'odori',
    name: '大通',
    keyword: '大通',
    areaCode: 'Z041',
    intro:
      '大通は札幌の中心部で、大通公園周辺に休憩や作業に使えるカフェが集まっています。条件で絞り込んで探せます。',
  },
  {
    slug: 'susukino',
    name: 'すすきの',
    keyword: 'すすきの',
    areaCode: 'Z041',
    intro:
      'すすきのは夜遅くまで開いている店も多いエリアです。締めのカフェや夜の休憩先を営業中表示で探せます。',
  },
  {
    slug: 'sendai',
    name: '仙台',
    keyword: '仙台',
    areaCode: 'Z053',
    intro:
      '仙台駅周辺は買い物や乗り換えの合間に使いやすいカフェが多いエリアです。作業向きの店も条件で絞り込めます。',
  },
  {
    slug: 'hiroshima',
    name: '広島',
    keyword: '広島',
    areaCode: 'Z074',
    intro:
      '広島市内は本通や八丁堀周辺を中心に、休憩や打ち合わせに使えるカフェが集まっています。条件で絞り込んで探せます。',
  },
  {
    slug: 'omiya',
    name: '大宮',
    keyword: '大宮',
    areaCode: 'Z013',
    intro:
      '大宮は乗り換え客が多く、駅周辺に日常使いしやすいカフェが集まるエリアです。短時間でも入りやすい店を探せます。',
  },
  {
    slug: 'chiba',
    name: '千葉',
    keyword: '千葉',
    areaCode: 'Z014',
    intro:
      '千葉駅周辺は買い物や待ち合わせに使えるカフェが多いエリアです。条件で絞り込んで目的の店を探せます。',
  },
  {
    slug: 'funabashi',
    name: '船橋',
    keyword: '船橋',
    areaCode: 'Z014',
    intro:
      '船橋は駅周辺に日常使いしやすいカフェが集まるエリアです。買い物の合間の休憩先を条件で探せます。',
  },
];

export interface AreaCondition {
  slug: string;
  /** 見出し用（例: Wi-Fiのある） */
  headingLabel: string;
  /** リンク・チップ用（例: Wi-Fi） */
  label: string;
  /** CafeSearchParams のフラグ名（複合条件は複数） */
  paramKeys: Array<'wifi' | 'privateRoom' | 'nonSmoking' | 'petAllowed'>;
  /** 条件ページの説明文（エリア名を差し込んで使う） */
  description: (areaName: string) => string;
}

export const areaConditions: Array<AreaCondition> = [
  {
    slug: 'wifi',
    headingLabel: 'Wi-Fiのある',
    label: 'Wi-Fi',
    paramKeys: ['wifi'],
    description: (areaName) =>
      `${areaName}でWi-Fiが使えるカフェをまとめました。作業やオンライン会議、勉強の場所探しに。営業中だけの絞り込みもできます。`,
  },
  {
    slug: 'work',
    headingLabel: '作業向きの',
    label: '作業向き',
    paramKeys: ['wifi', 'nonSmoking'],
    description: (areaName) =>
      `${areaName}で作業向きのカフェをまとめました。Wi-Fiが使えて禁煙席のある店を中心に掲載しています。電源の有無は店舗により異なるため、来店前に店舗へご確認ください。営業中だけの絞り込みもできます。`,
  },
  {
    slug: 'private-room',
    headingLabel: '個室のある',
    label: '個室',
    paramKeys: ['privateRoom'],
    description: (areaName) =>
      `${areaName}で個室のあるカフェをまとめました。打ち合わせや面談、周りを気にせず話したいときに。`,
  },
  {
    slug: 'non-smoking',
    headingLabel: '禁煙の',
    label: '禁煙',
    paramKeys: ['nonSmoking'],
    description: (areaName) =>
      `${areaName}の禁煙カフェをまとめました。煙を気にせずゆっくり過ごしたいときに。`,
  },
  {
    slug: 'pet',
    headingLabel: 'ペット可の',
    label: 'ペット可',
    paramKeys: ['petAllowed'],
    description: (areaName) =>
      `${areaName}でペット同伴できるカフェをまとめました。愛犬との散歩の合間の休憩に。条件は店舗により異なるため、来店前に店舗へご確認ください。`,
  },
];

export const getAreaPage = (slug: string): AreaPage | undefined =>
  areaPages.find((area) => area.slug === slug);

export const getAreaCondition = (slug: string): AreaCondition | undefined =>
  areaConditions.find((condition) => condition.slug === slug);

/**
 * SSR propsとしてクライアントへ渡せる条件定義。
 * descriptionは関数なのでJSON化で落ち、ハイドレーション時に例外になる。
 * 表示側ではslugから定義を引き直してdescriptionを使う。
 */
export type SerializableAreaCondition = Omit<AreaCondition, 'description'>;

export const serializeAreaCondition = (
  condition: AreaCondition,
): SerializableAreaCondition => {
  const { description: _description, ...serializable } = condition;
  return serializable;
};

/** エリアページ表示用の検索条件を組み立てる */
export const areaSearchParams = (
  area: AreaPage,
  condition?: AreaCondition,
): CafeSearchParams => ({
  ...defaultSearchParams,
  areaCode: area.areaCode,
  keyword: area.keyword,
  ...(condition
    ? Object.fromEntries(condition.paramKeys.map((key) => [key, true]))
    : {}),
});

export const areaPagePath = (
  area: AreaPage,
  condition?: Pick<AreaCondition, 'slug'>,
): string =>
  condition ? `/area/${area.slug}/${condition.slug}` : `/area/${area.slug}`;

/**
 * 掲載2件以下の条件ページ（2026-12-24に本番で実測、43ページ）。
 * 検索意図に対して答えが薄いためsitemapから除外する。ページ自体は残し、
 * 表示側ではSSRの掲載件数でnoindexを判定する（件数が回復すれば自動で戻る）。
 * sitemap側の除外リストは月次計測のたびに実測して見直す。
 */
export const thinConditionPagePaths: ReadonlySet<string> = new Set([
  '/area/akihabara/pet',
  '/area/akihabara/private-room',
  '/area/arashiyama/private-room',
  '/area/asakusa/private-room',
  '/area/daikanyama/private-room',
  '/area/daimyo/pet',
  '/area/daimyo/private-room',
  '/area/gion/pet',
  '/area/gion/private-room',
  '/area/hakata/private-room',
  '/area/horie/private-room',
  '/area/jiyugaoka/private-room',
  '/area/kagurazaka/pet',
  '/area/kagurazaka/private-room',
  '/area/karasuma/pet',
  '/area/karasuma/private-room',
  '/area/kawaramachi/pet',
  '/area/kawaramachi/private-room',
  '/area/kichijoji/private-room',
  '/area/kobe-motomachi/private-room',
  '/area/koenji/private-room',
  '/area/kyobashi-osaka/pet',
  '/area/kyobashi-osaka/private-room',
  '/area/minatomirai/pet',
  '/area/minatomirai/private-room',
  '/area/nakameguro/private-room',
  '/area/nakano/private-room',
  '/area/odori/pet',
  '/area/odori/private-room',
  '/area/osu/private-room',
  '/area/shimokitazawa/private-room',
  '/area/shinagawa/private-room',
  '/area/susukino/pet',
  '/area/susukino/private-room',
  '/area/tennoji/pet',
  '/area/tennoji/private-room',
  '/area/tokyo/pet',
  '/area/tokyo/private-room',
  '/area/ueno/pet',
  '/area/umeda/pet',
  '/area/yakuin/pet',
  '/area/yakuin/private-room',
  '/area/yokohama-motomachi/private-room',
]);

/**
 * 条件ページをnoindexにするか。SSRで取得した掲載件数が2件以下なら、
 * 検索結果に出しても答えが薄いためnoindexにする。取得不可時は判定を
 * 保留し（提供元の一時障害でインデックスを落とさない）、エリアトップは対象外。
 */
export const shouldNoindexConditionPage = (
  condition: Pick<AreaCondition, 'slug'> | null,
  totalCount: number,
  unavailable: boolean,
): boolean => condition !== null && !unavailable && totalCount <= 2;

/** 独自コンテンツ（ガイド）ページ。エリア別ガイドは解説があるエリア分だけ */
export const guidePaths = [
  '/guide',
  '/guide/work-cafe',
  '/guide/conditions',
  ...areaPages.filter((area) => getAreaGuide(area.slug)).map((area) => areaGuidePath(area.slug)),
];

/** sitemap.xml に載せるURL一覧（トップ・ガイド・エリアページ。薄い条件ページは除外） */
export const sitemapPaths = (): Array<string> => [
  '/',
  ...guidePaths,
  ...areaPages.flatMap((area) => [
    areaPagePath(area),
    ...areaConditions
      .map((condition) => areaPagePath(area, condition))
      .filter((path) => !thinConditionPagePaths.has(path)),
  ]),
];
