import type { NextApiRequest, NextApiResponse } from 'next';

/** 投稿機能は停止中。バックエンドリソースとデータは保持している。 */
const handler = (_req: NextApiRequest, res: NextApiResponse): void => {
  res.status(410).json({ error: 'posts are currently suspended' });
};

export default handler;
