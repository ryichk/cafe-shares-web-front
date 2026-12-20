/**
 * Cafe Shares 自前の店舗型。
 * UIコンポーネントはこの型だけに依存し、データ提供元（現在はホットペッパーグルメAPI）の
 * レスポンス形式や項目名を知らない。提供元を差し替える場合は provider 実装だけを置き換える。
 */
export interface Cafe {
  id: string;
  name: string;
  catchCopy: string;
  genreLabel: string;
  areaLabel: string;
  imageUrl: string;
  address: string;
  stationName: string;
  latitude: number;
  longitude: number;
  /** 提供元サイトの店舗ページURL（送客先） */
  externalUrl: string;
  /** 予算の表示文字列（例: 1000円）。不明な場合は空文字 */
  budgetLabel: string;
  /** 属性バッジ表示用。不明な場合は null */
  attributes: {
    wifi: boolean | null;
    privateRoom: boolean | null;
    nonSmoking: boolean | null;
    parking: boolean | null;
    petAllowed: boolean | null;
    cardAccepted: boolean | null;
  };
  /** 営業時間の表示テキスト（自由形式）。営業中判定にも使う。不明な場合は空文字 */
  openingHours: string;
  /** 定休日の表示テキスト（自由形式）。不明な場合は空文字 */
  closedDays: string;
  /** 詳細ページの項目表。ラベルも含めて provider 側で組み立てる */
  details: Array<{ label: string; value: string }>;
}

export type CafeSortOrder = 'recommended' | 'name' | 'area';

export interface CafeSearchParams {
  /** 取得開始位置（1始まり） */
  start: number;
  /** エリアコード。コード体系は provider 依存のため不透明な文字列として扱う */
  areaCode: string;
  keyword: string;
  wifi: boolean;
  privateRoom: boolean;
  nonSmoking: boolean;
  parking: boolean;
  petAllowed: boolean;
  cardAccepted: boolean;
  /** 営業中だけ表示（クライアント側で判定して絞り込む） */
  openNow: boolean;
  sortOrder: CafeSortOrder;
}

export interface CafeSearchResult {
  cafes: Array<Cafe>;
  totalCount: number;
  returnedCount: number;
  start: number;
  /** APIキー未設定や提供元エラーで取得できなかった場合 true */
  unavailable: boolean;
}

export const emptySearchResult = (start = 1): CafeSearchResult => ({
  cafes: [],
  totalCount: 0,
  returnedCount: 0,
  start,
  unavailable: true,
});
