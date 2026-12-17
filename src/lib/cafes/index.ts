/**
 * 店舗データ取得層の入口。
 * 現在の provider はホットペッパーグルメAPI（hotpepper.ts）。
 * 提供元を差し替える場合は、types.ts の型を返す別 provider を実装して
 * ここの切り替え先を変更する。UI側の変更は不要な形にしている。
 *
 * 注意: このモジュールはサーバー専用（APIキーを参照する）。
 * クライアントコンポーネントからは `import type` で型だけを参照すること。
 * CAFE_DATA_PROVIDER=mock のときはプレビュー用のモックデータを返す。
 */
import { searchCafes as searchHotpepper, getCafeById as getHotpepper } from './hotpepper';
import { searchCafesMock, getCafeByIdMock } from './mock';
import type { Cafe, CafeSearchParams, CafeSearchResult } from './types';

const useMock = process.env.CAFE_DATA_PROVIDER === 'mock';

export const searchCafes = (params: CafeSearchParams): Promise<CafeSearchResult> =>
  useMock ? searchCafesMock(params) : searchHotpepper(params);

export const getCafeById = (id: string): Promise<Cafe | null> =>
  useMock ? getCafeByIdMock(id) : getHotpepper(id);

export type { Cafe, CafeSearchParams, CafeSearchResult, CafeSortOrder } from './types';
