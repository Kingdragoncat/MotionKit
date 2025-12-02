import { Variants } from 'framer-motion';

export const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
  },
};

export const scaleOut: Variants = {
  show: { scale: 1, opacity: 1 },
  hidden: {
    scale: 0.8,
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' }
  },
};

export const springPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20
    }
  },
};

export const scaleUp: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  show: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' }
  },
};
