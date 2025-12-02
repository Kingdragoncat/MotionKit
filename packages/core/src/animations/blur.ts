import { Variants } from 'framer-motion';

export const blurIn: Variants = {
  hidden: { filter: 'blur(10px)', opacity: 0 },
  show: {
    filter: 'blur(0px)',
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  },
};

export const blurOut: Variants = {
  show: { filter: 'blur(0px)', opacity: 1 },
  hidden: {
    filter: 'blur(10px)',
    opacity: 0,
    transition: { duration: 0.4, ease: 'easeIn' }
  },
};

export const blurSlideUp: Variants = {
  hidden: { filter: 'blur(8px)', opacity: 0, y: 30 },
  show: {
    filter: 'blur(0px)',
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  },
};
