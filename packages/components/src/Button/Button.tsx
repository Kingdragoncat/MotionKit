import React from 'react';
import { motion, Variants, HTMLMotionProps } from 'framer-motion';
import { fadeIn, scaleUp } from '@motionkit/core';

export interface MotionButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  preset?: 'fadeIn' | 'scaleUp' | 'none';
  delay?: number;
}

const buttonVariants: Record<string, string> = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-600 hover:bg-gray-700 text-white',
  outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
  ghost: 'text-gray-700 hover:bg-gray-100',
};

const buttonSizes: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

const hoverAnimation = {
  scale: 1.05,
  transition: { duration: 0.2 }
};

const tapAnimation = {
  scale: 0.95,
  transition: { duration: 0.1 }
};

export const MotionButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      preset = 'fadeIn',
      delay = 0,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const presets: Record<string, Variants> = {
      fadeIn,
      scaleUp,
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

    const buttonClasses = `
      ${buttonVariants[variant]}
      ${buttonSizes[size]}
      ${className}
      font-medium rounded-lg transition-colors duration-200
      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
    `.trim().replace(/\s+/g, ' ');

    return (
      <motion.button
        ref={ref}
        variants={variantWithDelay}
        initial="hidden"
        animate="show"
        whileHover={props.disabled ? undefined : hoverAnimation}
        whileTap={props.disabled ? undefined : tapAnimation}
        className={buttonClasses}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

MotionButton.displayName = 'MotionButton';
