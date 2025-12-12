import { useEffect, useRef, useState } from 'react';

interface UseStaggeredScrollAnimationOptions {
  threshold?: number;
}

export function useStaggeredScrollAnimation(
  itemCount: number,
  options: UseStaggeredScrollAnimationOptions = {}
) {
  const { threshold = 0.2 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(itemCount).fill(false)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(new Array(itemCount).fill(true));
          }
        });
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [itemCount, threshold]);

  return { ref, visibleItems };
}
