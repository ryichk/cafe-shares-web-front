import type { GetServerSideProps, NextPage } from 'next';

import { ScrollToTop } from '../components';
import { searchCafes } from '../lib/cafes';
import type { CafeSearchResult } from '../lib/cafes/types';
import { defaultSearchParams } from '../lib/cafes/search-params';
import { Header, Footer, SearchResultContainer } from '../layouts';

const Home: NextPage<{ result: CafeSearchResult }> = ({ result }) => (
  <>
    <div className='dark:bg-dark dark:text-gray-300'>
      <Header />
      <div className='pt-32'>
        <SearchResultContainer initialResult={result} searchParams={defaultSearchParams} />
      </div>
      <div className='fixed right-3 sm:right-48 bottom-3'>
        <ScrollToTop />
      </div>
    </div>
    <Footer />
  </>
);

export const getServerSideProps: GetServerSideProps = async () => {
  const result = await searchCafes(defaultSearchParams);
  return { props: { result } };
};

export default Home;
