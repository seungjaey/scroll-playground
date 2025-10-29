import { SearchResult } from '../components/SearchResult';
import { AsyncBoundary } from '@thefarmersfront/async-boundary';

const Page = () => (
  <AsyncBoundary pendingFallback={<div>...loading</div>} rejectedFallback={() => <div>error</div>}>
    <SearchResult keyword="감자" />
  </AsyncBoundary>
);

export default Page;
