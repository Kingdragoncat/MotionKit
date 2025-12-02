import { motion } from 'framer-motion';
import { Variants } from 'framer-motion';
import { useState } from 'react';
import { staggerItem } from '@motionkit/core';

interface AnimationDemoProps {
  title: string;
  variants: Variants;
  description?: string;
}

export function AnimationDemo({ title, variants, description }: AnimationDemoProps) {
  const [key, setKey] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showText, setShowText] = useState(false);

  const replay = () => {
    setKey(prev => prev + 1);
  };

  // Create modified variants with adjusted duration
  const modifiedVariants: Variants = {
    hidden: variants.hidden,
    show: {
      ...variants.show,
      transition: {
        ...(typeof variants.show === 'object' && 'transition' in variants.show ? variants.show.transition : {}),
        duration: (typeof variants.show === 'object' &&
                  'transition' in variants.show &&
                  typeof variants.show.transition === 'object' &&
                  'duration' in variants.show.transition
                  ? variants.show.transition.duration as number
                  : 0.5) / speed,
      }
    }
  };

  return (
    <motion.div
      variants={staggerItem}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50 hover:border-gray-600/50 transition-colors"
    >
      <h3 className="text-base font-semibold text-white mb-3">{title}</h3>

      {description && <p className="text-xs text-gray-400 mb-4">{description}</p>}

      <div className="h-32 bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-lg flex items-center justify-center overflow-hidden border border-gray-700/30">
        <motion.div
          key={key}
          variants={modifiedVariants}
          initial="hidden"
          animate="show"
          className="bg-gray-700 rounded-lg shadow-2xl flex items-center justify-center text-white font-semibold text-sm px-6 py-3"
        >
          Sample Text
        </motion.div>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400 min-w-[45px]">Speed:</label>
          <input
            type="range"
            min="0.25"
            max="2"
            step="0.25"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="flex-1 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${((speed - 0.25) / 1.75) * 100}%, rgb(55, 65, 81) ${((speed - 0.25) / 1.75) * 100}%, rgb(55, 65, 81) 100%)`
            }}
          />
          <span className="text-xs text-gray-400 min-w-[30px] text-right">{speed}x</span>
        </div>

        <button
          onClick={replay}
          className="w-full text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors py-1.5 rounded-lg hover:bg-gray-700/30"
        >
          ↻ Replay
        </button>
      </div>
    </motion.div>
  );
}
