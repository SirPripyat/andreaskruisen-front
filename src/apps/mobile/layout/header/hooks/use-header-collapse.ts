import { type RefObject, useEffect, useState } from 'react';

type UseHeaderCollapseParams = {
  scrollRef: RefObject<HTMLElement | null>;
  barRef: RefObject<HTMLElement | null>;
};

export const useHeaderCollapse = ({
  scrollRef,
  barRef,
}: UseHeaderCollapseParams) => {
  const [titleElement, setTitleElement] = useState<HTMLElement | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const root = scrollRef.current;
    const barHeight = barRef.current?.offsetHeight ?? 0;

    if (!root || !titleElement) {
      setIsCollapsed(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsCollapsed(!entry.isIntersecting),
      { root, rootMargin: `-${barHeight}px 0px 0px 0px` },
    );

    observer.observe(titleElement);

    return () => observer.disconnect();
  }, [scrollRef, barRef, titleElement]);

  return { titleRef: setTitleElement, isCollapsed };
};
