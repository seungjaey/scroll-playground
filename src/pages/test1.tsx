import { SearchResult } from '../components/SearchResult';
import { AsyncBoundary } from '@thefarmersfront/async-boundary';

import { useScrollRestoration } from '../hooks/useScrollRestoration';

const Page = () => {
  useScrollRestoration('test1-scroll');
  return (
    <AsyncBoundary pendingFallback={<div>...loading</div>} rejectedFallback={() => <div>error</div>}>
      <SearchResult keyword="바나나" />
    </AsyncBoundary>
  );
};

export default Page;
