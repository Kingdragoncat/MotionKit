import React from 'react';
import { motion, Variants, HTMLMotionProps } from 'framer-motion';
import { fadeInUp, scaleIn, blurSlideUp } from '@motionkit/core';

export interface MotionCardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  preset?: 'fadeInUp' | 'scaleIn' | 'blurSlideUp' | 'none';
  delay?: number;
  hoverScale?: boolean;
  hoverLift?: boolean;
}

export const MotionCard = React.forwardRef<HTMLDivElement, MotionCardProps>(
  (
    {
      preset = 'fadeInUp',
      delay = 0,
      hoverScale = false,
      hoverLift = true,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const presets: Record<string, Variants> = {
      fadeInUp,
      scaleIn,
      blurSlideUp,
      none: { hidden: {}, show: {} },
    };

    const selectedPreset = presets[preset];
    const variantWithDelay = {
      ...selectedPreset,
      show: {
        ...selectedPreset.show,
        transition: {
          ...(selectedPreset.show as any)?.transition,
          delay,
        },
      },
    };

    const hoverAnimation: any = {};
    if (hoverScale) {
      hoverAnimation.scale = 1.03;
    }
    if (hoverLift) {
      hoverAnimation.y = -8;
      hoverAnimation.boxShadow = '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)';
    }

    const cardClasses = `
      ${className}
      bg-white rounded-xl p-6 shadow-md border border-gray-200
      transition-shadow duration-300
    `.trim().replace(/\s+/g, ' ');

    return (
      <motion.div
        ref={ref}
        variants={variantWithDelay}
        initial="hidden"
        animate="show"
        whileHover={hoverAnimation}
        transition={{ duration: 0.3 }}
        className={cardClasses}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

MotionCard.displayName = 'MotionCard';
