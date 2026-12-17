import type { NextApiRequest, NextApiResponse } from 'next';

import { searchCafes } from '../../lib/cafes';
import { parseSearchParams } from '../../lib/cafes/search-params';

/**
 * クライアントの追加読み込み用。provider の生レスポンスではなく、
 * 自前の CafeSearchResult 型で返す。
 */
const handler = async (req: NextApiRequest, res: NextApiResponse): Promise<void> => {
  const params = parseSearchParams(req.query);
  const result = await searchCafes(params);
  res.status(200).json(result);
};

export default handler;
