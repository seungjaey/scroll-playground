import type { ReactNode } from 'react';
import Link from 'next/link';

type Props = {
  children?: ReactNode;
};

const Layout = ({ children }: Props) => (
  <div className="relative container mx-auto max-w-[480px]">
    <div className="bg-white py-8 px-4">{children}</div>
    <div className="fixed top-0 left-10 bg-white py-8 px-4">
      <div className="flex flex-col gap-4">
        <Link href="/" passHref>
          <a>홈</a>
        </Link>
        <Link href="/test1" passHref>
          <a>테스트1</a>
        </Link>
        <Link href="/test2" passHref>
          <a>테스트2</a>
        </Link>
      </div>
    </div>
  </div>
);

export { Layout };
