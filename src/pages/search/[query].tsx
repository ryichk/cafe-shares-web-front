import type { GetServerSideProps, NextPage } from 'next';

import { ScrollToTop } from '../../components';
import { searchCafes } from '../../lib/cafes';
import type { CafeSearchParams, CafeSearchResult } from '../../lib/cafes/types';
import { parseSearchParams, serializeSearchParams } from '../../lib/cafes/search-params';
import { SearchControls } from '../../components/SearchControls';
import { Header, Footer, SearchResultContainer } from '../../layouts';

interface SearchResultProps {
  result: CafeSearchResult;
  searchParams: CafeSearchParams;
}

const SearchResult: NextPage<SearchResultProps> = ({ result, searchParams }) => (
  <>
    <div>
      <Header />
      <SearchControls searchParams={searchParams} />
      <div>
        <SearchResultContainer
          key={serializeSearchParams(searchParams)}
          initialResult={result}
          searchParams={searchParams}
        />
      </div>
      <div className='fixed right-3 sm:right-48 bottom-3'>
        <ScrollToTop />
      </div>
    </div>
    <Footer />
  </>
);

export const getServerSideProps: GetServerSideProps<SearchResultProps> = async (context) => {
  context.res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const query = typeof context.query.query === 'string' ? context.query.query : '';
  const searchParams = parseSearchParams(query);
  const result = await searchCafes(searchParams);
  return { props: { result, searchParams } };
};

export default SearchResult;
