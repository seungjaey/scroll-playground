import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Layout } from '../components/Layout';
import { useDisableScrollRestoration } from '../hooks/useDisableScrollRestoration';
import { useDebug } from '../hooks/useDebug';

export default function App({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(new QueryClient());
  useDisableScrollRestoration();
  useDebug();
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </QueryClientProvider>
  );
}
