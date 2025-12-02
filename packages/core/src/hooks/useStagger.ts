import { Variants } from 'framer-motion';

export interface StaggerConfig {
  staggerDelay?: number;
  delayChildren?: number;
}

/**
 * Hook to generate stagger animation configs
 * @param config - Stagger configuration options
 */
export function useStagger(config: StaggerConfig = {}): Variants {
  const { staggerDelay = 0.1, delayChildren = 0 } = config;

  return {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };
}

/**
 * Default stagger item variant to use with useStagger container
 */
export const staggerItemVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};
