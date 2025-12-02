import { useMotionValue, useSpring } from 'framer-motion';
import { useEffect } from 'react';

export interface CursorFollowOptions {
  stiffness?: number;
  damping?: number;
  mass?: number;
}

/**
 * Hook to create smooth cursor following effect
 * @param options - Spring physics configuration
 */
export function useCursorFollow(options: CursorFollowOptions = {}) {
  const { stiffness = 150, damping = 20, mass = 0.1 } = options;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { stiffness, damping, mass };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY]);

  return {
    x: cursorXSpring,
    y: cursorYSpring,
  };
}
