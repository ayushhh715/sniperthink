import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook that uses IntersectionObserver to detect when an element
 * enters the viewport. Returns isVisible state and a ref to attach.
 */
const useIntersectionObserver = (options = {}) => {
  const {
    threshold = 0.2,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [intersectionRatio, setIntersectionRatio] = useState(0);
  const elementRef = useRef(null);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIntersectionRatio(entry.intersectionRatio);

        if (triggerOnce) {
          if (visible && !hasTriggered.current) {
            setIsVisible(true);
            hasTriggered.current = true;
            observer.unobserve(element);
          }
        } else {
          setIsVisible(visible);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { isVisible, intersectionRatio, elementRef };
};

export default useIntersectionObserver;
