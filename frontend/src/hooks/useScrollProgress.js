import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook that tracks scroll progress within a container element.
 * Returns a value between 0 and 1 representing how far the user has scrolled
 * through the target element.
 */
const useScrollProgress = (options = {}) => {
  const { offset = 0, throttleMs = 16 } = options;
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const ticking = useRef(false);

  const calculateProgress = useCallback(() => {
    if (!containerRef.current) return;

    const element = containerRef.current;
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const elementTop = rect.top - offset;
    const elementHeight = rect.height;

    // Calculate how much of the element has been scrolled through
    const totalScrollableDistance = elementHeight + windowHeight;
    const scrolled = windowHeight - elementTop;
    const progress = Math.max(0, Math.min(1, scrolled / totalScrollableDistance));

    setScrollProgress(progress);
  }, [offset]);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => {
          calculateProgress();
          ticking.current = false;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [calculateProgress]);

  return { scrollProgress, containerRef };
};

export default useScrollProgress;
