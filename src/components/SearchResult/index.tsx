import { LazyImage } from '@thefarmersfront/lazy-image';
import { useSearch } from '../../hooks/useSearch';
import { useEffect } from 'react';

type Props = {
  keyword: string;
};

const SearchResult = ({ keyword }: Props) => {
  const { data, status, fetchStatus } = useSearch(keyword);

  return (
    <ul className="relative">
      <li className="fixed top-0 right-10 flex flex-col gap-4 bg-white p-4">
        <span>{`status : ${status}`}</span>
        <span>{`fetchStatus : ${fetchStatus}`}</span>
      </li>
      {data.map((item, i) => {
        const { no, name, productVerticalMediumUrl } = item;
        return (
          <li key={`${no}-${i}`} className="flex flex-col gap-4">
            <div className="aspect-square">
              <LazyImage src={productVerticalMediumUrl} />
            </div>
            <div>
              <span>{`${no} - ${name}`}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export { SearchResult };
