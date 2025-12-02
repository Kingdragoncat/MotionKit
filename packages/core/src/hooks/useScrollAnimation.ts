import { useInView } from 'framer-motion';
import { useRef } from 'react';

export interface ScrollAnimationOptions {
  once?: boolean;
  amount?: number | 'some' | 'all';
  margin?: `${number}px` | `${number}px ${number}px` | `${number}px ${number}px ${number}px` | `${number}px ${number}px ${number}px ${number}px`;
}

/**
 * Hook to trigger animations on scroll
 * @param options - Scroll animation configuration
 */
export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const { once = true, amount = 0.3, margin = '0px' } = options;

  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once, amount, margin });

  return {
    ref,
    isInView,
    animate: isInView ? 'show' : 'hidden',
  };
}
