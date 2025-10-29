import { useEffect } from 'react';

const useDebug = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const events = ['pagehide', 'pageshow', 'load'];

    const eventLogger = (event: Event) => {
      switch (event.type) {
        case 'pagehide':
        case 'pageshow': {
          // @ts-ignore
          let isPersisted = event.persisted ? 'persisted' : 'not persisted';
          console.log(`Event: ${event.type} - ${isPersisted}`);
          break;
        }
        default:
          console.log(`Event: ${event.type}`);
          break;
      }
    };

    events.forEach((eventName) => window.addEventListener(eventName, eventLogger));
    return () => {
      events.forEach((eventName) => window.removeEventListener(eventName, eventLogger));
    };
  }, []);
};

export { useDebug };
