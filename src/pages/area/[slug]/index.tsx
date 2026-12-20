import type { GetServerSideProps, NextPage } from 'next';

import { AreaPageView, type AreaPageViewProps } from '../../../components/AreaPageView';
import { areaSearchParams, getAreaPage } from '../../../data/areaPages';
import { searchCafes } from '../../../lib/cafes';

const AreaIndexPage: NextPage<AreaPageViewProps> = (props) => <AreaPageView {...props} />;

export const getServerSideProps: GetServerSideProps<AreaPageViewProps> = async (context) => {
  const slug = typeof context.query.slug === 'string' ? context.query.slug : '';
  const area = getAreaPage(slug);
  if (!area) return { notFound: true };
  // 検索ページと同じく短いCDNキャッシュ（提供元規約のキャッシュ基準内）
  context.res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const searchParams = areaSearchParams(area);
  const result = await searchCafes(searchParams);
  return { props: { area, condition: null, result, searchParams } };
};

export default AreaIndexPage;
