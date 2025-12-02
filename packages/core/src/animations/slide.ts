import { Variants } from 'framer-motion';

export const slideLeft: Variants = {
  hidden: { x: '100%' },
  show: {
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  },
};

export const slideRight: Variants = {
  hidden: { x: '-100%' },
  show: {
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  },
};

export const slideUp: Variants = {
  hidden: { y: '100%' },
  show: {
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  },
};

export const slideDown: Variants = {
  hidden: { y: '-100%' },
  show: {
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  },
};
