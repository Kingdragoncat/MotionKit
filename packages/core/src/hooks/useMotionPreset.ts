import { Variants } from 'framer-motion';
import * as animations from '../animations';

type PresetName = keyof typeof animations;

export interface MotionPresetOptions {
  delay?: number;
  duration?: number;
  staggerDelay?: number;
}

/**
 * Hook to get and customize motion presets
 * @param presetName - Name of the preset animation
 * @param options - Optional customization (delay, duration, staggerDelay)
 */
export function useMotionPreset(
  presetName: PresetName,
  options: MotionPresetOptions = {}
): Variants {
  const preset = animations[presetName];

  if (typeof preset === 'function') {
    return preset(options.staggerDelay);
  }

  if (!preset || typeof preset !== 'object') {
    console.warn(`Motion preset "${presetName}" not found`);
    return { hidden: {}, show: {} };
  }

  if (!options.delay && !options.duration) {
    return preset as Variants;
  }

  const customized: Variants = {};

  Object.keys(preset).forEach((key) => {
    const variant = (preset as any)[key];
    if (typeof variant === 'object') {
      customized[key] = {
        ...variant,
        transition: {
          ...variant.transition,
          ...(options.delay !== undefined && { delay: options.delay }),
          ...(options.duration !== undefined && { duration: options.duration }),
        },
      };
    } else {
      customized[key] = variant;
    }
  });

  return customized;
}
