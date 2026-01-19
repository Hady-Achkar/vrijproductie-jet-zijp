"use client";

import { useEffect, useState, useRef, RefObject } from "react";

export interface ScrollProgress {
  chapterId: string;
  progress: number; // 0-1
  isActive: boolean;
  isVisible: boolean;
}

interface UseScrollObserverOptions {
  threshold?: number[];
  rootMargin?: string;
}

export function useScrollObserver(
  chapterId: string,
  ref: RefObject<HTMLElement | null>,
  options: UseScrollObserverOptions = {}
): ScrollProgress {
  const { threshold = [0, 0.25, 0.5, 0.75, 1], rootMargin = "-20% 0px -20% 0px" } = options;

  const [scrollProgress, setScrollProgress] = useState<ScrollProgress>({
    chapterId,
    progress: 0,
    isActive: false,
    isVisible: false,
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let isMounted = true;

    // Intersection Observer for visibility and active state
    const observer = new IntersectionObserver(
      (entries) => {
        if (!isMounted) return;
        entries.forEach((entry) => {
          setScrollProgress((prev) => ({
            ...prev,
            isVisible: entry.isIntersecting,
            isActive: entry.intersectionRatio > 0.3,
          }));
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    // Scroll listener for precise progress calculation
    const handleScroll = () => {
      if (!element || !isMounted) return;

      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate progress based on element position
      // Progress is 0 when element top is at bottom of viewport
      // Progress is 1 when element bottom is at top of viewport
      const scrollStart = rect.top - windowHeight;
      const scrollEnd = rect.bottom;
      const scrollDistance = scrollEnd - scrollStart;
      const scrolled = -scrollStart;

      let progress = scrolled / scrollDistance;
      progress = Math.max(0, Math.min(1, progress)); // Clamp between 0 and 1

      // Only update if progress changed significantly (> 0.01 difference)
      setScrollProgress((prev) => {
        const diff = Math.abs(prev.progress - progress);
        if (diff > 0.01) {
          return {
            ...prev,
            progress,
          };
        }
        return prev;
      });
    };

    // Throttle scroll events for performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking && isMounted) {
        window.requestAnimationFrame(() => {
          if (isMounted) {
            handleScroll();
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });

    // Initial calculation after a brief delay
    const timeoutId = setTimeout(() => {
      if (isMounted) {
        handleScroll();
      }
    }, 100);

    return () => {
      isMounted = false;
      observer.disconnect();
      window.removeEventListener("scroll", throttledScroll);
      clearTimeout(timeoutId);
    };
  }, [chapterId, ref, threshold, rootMargin]);

  return scrollProgress;
}

// Hook to observe multiple chapters and determine which is currently active
export function useActiveChapter(
  chapters: Array<{ id: string; ref: RefObject<HTMLElement | null> }>
): string | null {
  const [activeChapter, setActiveChapter] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry with the highest intersection ratio
        let maxRatio = 0;
        let maxEntry: IntersectionObserverEntry | undefined;

        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            maxEntry = entry;
          }
        });

        if (maxEntry) {
          const chapterId = maxEntry.target.getAttribute("data-chapter-id");
          if (chapterId) {
            setActiveChapter(chapterId);
          }
        }
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: "-40% 0px -40% 0px",
      }
    );

    chapters.forEach(({ ref }) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [chapters]);

  return activeChapter;
}
