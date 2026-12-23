import type { GetServerSideProps, NextPage } from 'next';

import { AreaPageView, type AreaPageViewProps } from '../../../components/AreaPageView';
import {
  areaSearchParams,
  getAreaCondition,
  getAreaPage,
  serializeAreaCondition,
} from '../../../data/areaPages';
import { searchCafes } from '../../../lib/cafes';

const AreaConditionPage: NextPage<AreaPageViewProps> = (props) => <AreaPageView {...props} />;

export const getServerSideProps: GetServerSideProps<AreaPageViewProps> = async (context) => {
  const slug = typeof context.query.slug === 'string' ? context.query.slug : '';
  const conditionSlug =
    typeof context.query.condition === 'string' ? context.query.condition : '';
  const area = getAreaPage(slug);
  const condition = getAreaCondition(conditionSlug);
  if (!area || !condition) return { notFound: true };
  // 検索ページと同じく短いCDNキャッシュ（提供元規約のキャッシュ基準内）
  context.res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const searchParams = areaSearchParams(area, condition);
  const result = await searchCafes(searchParams);
  return {
    props: { area, condition: serializeAreaCondition(condition), result, searchParams },
  };
};

export default AreaConditionPage;
