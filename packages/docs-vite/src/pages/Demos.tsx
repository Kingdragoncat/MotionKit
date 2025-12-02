import { AnimationDemo } from '../components/AnimationDemo';
import { FullPageDemo } from '../components/FullPageDemo';
import {
  fadeIn,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  fadeOut,
  slideLeft,
  slideRight,
  slideUp,
  slideDown,
  scaleIn,
  scaleOut,
  springPop,
  scaleUp,
  rotateIn,
  rotateOut,
  flipIn,
  flipOut,
  blurIn,
  blurOut,
  blurSlideUp,
} from '@motionkit/core';
import { motion } from 'framer-motion';
import { staggerChildren, staggerItem } from '@motionkit/core';

export function Demos() {
  const fadeAnimations = [
    { title: 'fadeIn', variants: fadeIn, description: 'Simple fade in effect' },
    { title: 'fadeInUp', variants: fadeInUp, description: 'Fade in from bottom' },
    { title: 'fadeInDown', variants: fadeInDown, description: 'Fade in from top' },
    { title: 'fadeInLeft', variants: fadeInLeft, description: 'Fade in from left' },
    { title: 'fadeInRight', variants: fadeInRight, description: 'Fade in from right' },
    { title: 'fadeOut', variants: fadeOut, description: 'Fade out effect' },
  ];

  const slideAnimations = [
    { title: 'slideLeft', variants: slideLeft, description: 'Slide from right' },
    { title: 'slideRight', variants: slideRight, description: 'Slide from left' },
    { title: 'slideUp', variants: slideUp, description: 'Slide from bottom' },
    { title: 'slideDown', variants: slideDown, description: 'Slide from top' },
  ];

  const scaleAnimations = [
    { title: 'scaleIn', variants: scaleIn, description: 'Scale up with fade' },
    { title: 'scaleOut', variants: scaleOut, description: 'Scale down with fade' },
    { title: 'springPop', variants: springPop, description: 'Spring-based pop' },
    { title: 'scaleUp', variants: scaleUp, description: 'Subtle scale up' },
  ];

  const rotateAnimations = [
    { title: 'rotateIn', variants: rotateIn, description: 'Rotate in with fade' },
    { title: 'rotateOut', variants: rotateOut, description: 'Rotate out with fade' },
    { title: 'flipIn', variants: flipIn, description: '3D flip in effect' },
    { title: 'flipOut', variants: flipOut, description: '3D flip out effect' },
  ];

  const blurAnimations = [
    { title: 'blurIn', variants: blurIn, description: 'Blur to clear' },
    { title: 'blurOut', variants: blurOut, description: 'Clear to blur' },
    { title: 'blurSlideUp', variants: blurSlideUp, description: 'Blur with slide' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            MotionKit
          </h1>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto mb-4">
            Modern Animation Library for React
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            20+ production-ready animation presets powered by Framer Motion
          </p>
        </motion.div>

        {/* Fade Animations */}
        <Section title="Fade Animations">
          {fadeAnimations.map((anim, i) => (
            <AnimationDemo key={i} {...anim} />
          ))}
        </Section>

        {/* Slide Animations */}
        <Section title="Slide Animations">
          {slideAnimations.map((anim, i) => (
            <AnimationDemo key={i} {...anim} />
          ))}
        </Section>

        {/* Scale Animations */}
        <Section title="Scale Animations">
          {scaleAnimations.map((anim, i) => (
            <AnimationDemo key={i} {...anim} />
          ))}
        </Section>

        {/* Rotate Animations */}
        <Section title="Rotate Animations">
          {rotateAnimations.map((anim, i) => (
            <AnimationDemo key={i} {...anim} />
          ))}
        </Section>

        {/* Blur Animations */}
        <Section title="Blur Animations">
          {blurAnimations.map((anim, i) => (
            <AnimationDemo key={i} {...anim} />
          ))}
        </Section>

        {/* Full Page Demo */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold mb-8 text-white">Full Page Example</h3>
          <FullPageDemo />
        </motion.div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      variants={staggerChildren(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="mb-20"
    >
      <motion.h3
        variants={staggerItem}
        className="text-3xl font-bold mb-8 text-white"
      >
        {title}
      </motion.h3>
      <motion.div
        variants={staggerChildren(0.05)}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {children}
      </motion.div>
    </motion.section>
  );
}

