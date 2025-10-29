import { useRouter } from 'next/router';
import { useEffect } from 'react';

const useScrollRestoration = (scrollKey: string) => {
  const router = useRouter();
  useEffect(() => {
    const saveScrollPosition = () => {
      sessionStorage.setItem(scrollKey, String(window.scrollY));
    };

    const startRouting = (url: string) => {
      saveScrollPosition();
    };

    const completeRouting = () => {
      const y = Number(sessionStorage.getItem(scrollKey) || 0);
      requestAnimationFrame(() => window.scrollTo(0, y));
    };

    router.events.on('routeChangeStart', startRouting);
    router.events.on('routeChangeComplete', completeRouting);

    const initial = Number(sessionStorage.getItem(scrollKey) || 0);
    requestAnimationFrame(() => window.scrollTo(0, initial));

    return () => {
      router.events.off('routeChangeStart', startRouting);
      router.events.off('routeChangeComplete', completeRouting);
    };
  }, [router]);

  return null;
};

export { useScrollRestoration };
