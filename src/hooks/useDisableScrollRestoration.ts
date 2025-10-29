import { useEffect } from 'react';

const useDisableScrollRestoration = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    window.history.scrollRestoration = 'manual';
  }, []);
};

export { useDisableScrollRestoration };
