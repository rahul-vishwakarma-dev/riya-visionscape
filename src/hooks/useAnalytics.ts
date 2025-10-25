import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, trackTimeSpent, trackUserEngagement } from '@/lib/firebase';

export const useAnalytics = (pageName: string) => {
  const location = useLocation();
  const startTimeRef = useRef<number>(Date.now());
  const hasTrackedRef = useRef<boolean>(false);

  useEffect(() => {
    // Track page view on mount
    if (!hasTrackedRef.current) {
      trackPageView(pageName, document.title);
      hasTrackedRef.current = true;
    }

    // Track time spent on page
    const handleBeforeUnload = () => {
      const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
      trackTimeSpent(pageName, timeSpent);
    };

    // Track user interactions
    const handleClick = () => {
      trackUserEngagement('click', 1);
    };

    const handleScroll = () => {
      const scrollPercentage = Math.floor(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      if (scrollPercentage > 0 && scrollPercentage % 25 === 0) {
        trackUserEngagement('scroll', scrollPercentage);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll);

    return () => {
      // Track time spent when component unmounts
      const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
      trackTimeSpent(pageName, timeSpent);

      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pageName, location]);

  return null;
};

