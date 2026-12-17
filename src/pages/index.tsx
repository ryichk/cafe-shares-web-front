import type { GetServerSideProps, NextPage } from 'next';

import { ScrollToTop } from '../components';
import { searchCafes } from '../lib/cafes';
import type { CafeSearchResult } from '../lib/cafes/types';
import { defaultSearchParams } from '../lib/cafes/search-params';
import { SearchControls } from '../components/SearchControls';
import { Header, Footer, SearchResultContainer } from '../layouts';

const Home: NextPage<{ result: CafeSearchResult }> = ({ result }) => (
  <>
    <div>
      <Header />
      <SearchControls searchParams={defaultSearchParams} />
      <div>
        <SearchResultContainer initialResult={result} searchParams={defaultSearchParams} />
      </div>
      <div className='fixed right-3 sm:right-48 bottom-3'>
        <ScrollToTop />
      </div>
    </div>
    <Footer />
  </>
);

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // 関数実行を抑えるため短いCDNキャッシュを効かせる（提供元規約のキャッシュ可否が不明なため5分に留める）
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const result = await searchCafes(defaultSearchParams);
  return { props: { result } };
};

export default Home;
