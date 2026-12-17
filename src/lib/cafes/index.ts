/**
 * 店舗データ取得層の入口。
 * 現在の provider はホットペッパーグルメAPI（hotpepper.ts）。
 * 提供元を差し替える場合は、types.ts の型を返す別 provider を実装して
 * ここの再エクスポートを切り替える。UI側の変更は不要な形にしている。
 *
 * 注意: このモジュールはサーバー専用（APIキーを参照する）。
 * クライアントコンポーネントからは `import type` で型だけを参照すること。
 */
export { searchCafes, getCafeById } from './hotpepper';
export type { Cafe, CafeSearchParams, CafeSearchResult, CafeSortOrder } from './types';
