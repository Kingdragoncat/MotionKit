import { Variants } from 'framer-motion';

export const rotateIn: Variants = {
  hidden: { rotate: -180, opacity: 0 },
  show: {
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  },
};

export const rotateOut: Variants = {
  show: { rotate: 0, opacity: 1 },
  hidden: {
    rotate: 180,
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' }
  },
};

export const flipIn: Variants = {
  hidden: { rotateY: 90, opacity: 0 },
  show: {
    rotateY: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  },
};

export const flipOut: Variants = {
  show: { rotateY: 0, opacity: 1 },
  hidden: {
    rotateY: -90,
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' }
  },
};
