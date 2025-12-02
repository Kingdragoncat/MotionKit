import { motion, useMotionValue, useTransform } from 'framer-motion';
import { fadeInUp, fadeIn, fadeInDown, fadeInLeft, fadeInRight, scaleIn, scaleOut, slideLeft, slideRight, slideUp, slideDown, rotateIn, flipIn, blurIn, blurSlideUp, springPop, staggerChildren, staggerItem } from '@motionkit/core';
import { useState } from 'react';

const demoVersions = [
  {
    name: 'Smooth & Elegant',
    heroAnim: fadeInUp,
    featureAnim: fadeIn,
    statsAnim: scaleIn,
    testimonialAnim: slideLeft,
    ctaAnim: springPop,
    contentAnim: blurIn,
  },
  {
    name: 'Dynamic & Bold',
    heroAnim: slideDown,
    featureAnim: rotateIn,
    statsAnim: flipIn,
    testimonialAnim: slideRight,
    ctaAnim: scaleOut,
    contentAnim: fadeInLeft,
  },
  {
    name: 'Modern & Sleek',
    heroAnim: blurSlideUp,
    featureAnim: slideUp,
    statsAnim: fadeInRight,
    testimonialAnim: fadeInDown,
    ctaAnim: rotateIn,
    contentAnim: slideLeft,
  },
];

export function FullPageDemo() {
  const [key, setKey] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [versionIndex, setVersionIndex] = useState(0);

  const currentVersion = demoVersions[versionIndex];

  const replay = () => {
    setKey(prev => prev + 1);
  };

  const nextVersion = () => {
    setVersionIndex((prev) => (prev + 1) % demoVersions.length);
    setKey(prev => prev + 1);
  };

  const prevVersion = () => {
    setVersionIndex((prev) => (prev - 1 + demoVersions.length) % demoVersions.length);
    setKey(prev => prev + 1);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-semibold text-white">Full Page Animation Demo</h3>
          <div className="flex items-center gap-2">
            <motion.button
              onClick={prevVersion}
              whileHover={{ scale: 1.1, x: -2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              ←
            </motion.button>
            <span className="text-sm text-gray-400 min-w-[140px] text-center">
              {currentVersion.name}
            </span>
            <motion.button
              onClick={nextVersion}
              whileHover={{ scale: 1.1, x: 2 }}
              whileTap={{ scale: 0.9 }}
              className="text-gray-400 hover:text-white transition-colors p-2"
            >
              →
            </motion.button>
          </div>
        </div>
        <motion.button
          onClick={replay}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors px-4 py-2 rounded-lg hover:bg-gray-700/30"
        >
          ↻ Replay
        </motion.button>
      </div>

      <div key={key} className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 min-h-[800px] overflow-hidden">
        {/* Hero Section with Parallax */}
        <motion.div
          variants={currentVersion.heroAnim}
          initial="hidden"
          animate="show"
          className="text-center mb-16 relative"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl"
          />
          <motion.h1
            variants={currentVersion.heroAnim}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="text-6xl font-bold text-white mb-4 relative z-10"
          >
            Welcome to Our Platform
          </motion.h1>
          <motion.p
            variants={currentVersion.heroAnim}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-400 relative z-10"
          >
            Build amazing products with cutting-edge technology
          </motion.p>

          {/* Animated badges */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerChildren(0.1)}
            className="flex gap-3 justify-center mt-6 relative z-10"
          >
            {['Trusted by 10k+', 'Award Winning', '24/7 Support'].map((badge, i) => (
              <motion.span
                key={i}
                variants={staggerItem}
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-300 border border-gray-700"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Features Grid with Advanced Hover */}
        <motion.div
          variants={staggerChildren(0.1)}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { title: 'Fast Performance', desc: 'Lightning-fast load times and smooth interactions' },
            { title: 'Easy to Use', desc: 'Intuitive interface designed for everyone' },
            { title: 'Secure & Reliable', desc: 'Enterprise-grade security and 99.9% uptime' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              variants={currentVersion.featureAnim}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.6 + i * 0.1 }}
              whileHover={{
                y: -8,
                transition: { type: 'spring', stiffness: 400, damping: 10 }
              }}
              onHoverStart={() => setHoveredCard(i)}
              onHoverEnd={() => setHoveredCard(null)}
              className="bg-gray-800/50 rounded-lg p-6 border border-gray-700/50 cursor-pointer relative overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredCard === i ? 0.1 : 0 }}
                className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500"
              />
              <h3 className="text-lg font-semibold text-white mb-2 relative z-10">{feature.title}</h3>
              <p className="text-sm text-gray-400 relative z-10">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section with Counter Animation */}
        <motion.div
          variants={currentVersion.statsAnim}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.9 }}
          className="grid grid-cols-3 gap-8 mb-16 bg-gray-800/30 rounded-lg p-8 border border-gray-700/30"
        >
          {[
            { value: '50K+', label: 'Active Users' },
            { value: '99.9%', label: 'Uptime' },
            { value: '4.9/5', label: 'Rating' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial Card */}
        <motion.div
          variants={currentVersion.testimonialAnim}
          initial="hidden"
          animate="show"
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.02 }}
          className="mb-16 bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg p-8 border border-gray-700/50 relative overflow-hidden"
        >
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
            className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          />
          <div className="relative z-10">
            <div className="text-6xl mb-4">"</div>
            <p className="text-lg text-gray-300 mb-6 italic">
              This platform completely transformed how we work. The speed and reliability are unmatched.
              Our team productivity increased by 300% in just three months!
            </p>
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full"
              />
              <div>
                <div className="font-semibold text-white">Sarah Johnson</div>
                <div className="text-sm text-gray-400">CEO, TechCorp</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section with Magnetic Button */}
        <motion.div
          variants={currentVersion.ctaAnim}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.2 }}
          className="text-center mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-10 py-4 rounded-lg shadow-lg relative overflow-hidden"
            >
              <motion.span
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-white/20"
              />
              <span className="relative z-10">Get Started Now →</span>
            </motion.button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-sm text-gray-400 mt-4"
          >
            No credit card required • Free 14-day trial
          </motion.p>
        </motion.div>

        {/* Content Section with Reveal Animation */}
        <motion.div
          variants={currentVersion.contentAnim}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.4 }}
          className="bg-gray-800/30 rounded-lg p-8 border border-gray-700/30"
        >
          <motion.h2
            className="text-3xl font-bold text-white mb-6"
          >
            Why Choose Us?
          </motion.h2>

          <motion.div
            variants={staggerChildren(0.1)}
            initial="hidden"
            animate="show"
            className="space-y-4"
          >
            {[
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
              'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.',
              'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae.'
            ].map((text, i) => (
              <motion.p
                key={i}
                variants={staggerItem}
                whileHover={{ x: 10 }}
                className="text-gray-400 pl-4 border-l-2 border-gray-700 hover:border-blue-500 transition-colors cursor-default"
              >
                {text}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
