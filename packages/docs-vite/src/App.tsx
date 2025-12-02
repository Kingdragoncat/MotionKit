import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  fadeInUp,
  staggerChildren,
  staggerItem,
  scaleIn,
} from '@motionkit/core';
import { MotionButton, MotionCard } from '@motionkit/components';

const features = [
  {
    title: '20+ Animation Presets',
    description: 'Pre-built animations ready to use: fade, slide, scale, rotate, blur and more.',
    icon: '✨',
  },
  {
    title: 'Beautiful Components',
    description: 'Polished UI components with built-in motion. Buttons, Cards, Modals, and more.',
    icon: '🎨',
  },
  {
    title: 'TypeScript First',
    description: 'Fully typed with TypeScript for excellent developer experience and IntelliSense.',
    icon: '📘',
  },
  {
    title: 'Powerful Hooks',
    description: 'Custom hooks for scroll animations, stagger effects, and accessibility.',
    icon: '🪝',
  },
  {
    title: 'Lightweight & Fast',
    description: 'Built on Framer Motion with minimal bundle size impact.',
    icon: '⚡',
  },
  {
    title: 'Accessible',
    description: 'Respects prefers-reduced-motion and includes ARIA labels.',
    icon: '♿',
  },
];

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MotionKit
            </h1>
            <Link
              to="/demos"
              className="text-sm text-gray-600 hover:text-gray-900 font-medium"
            >
              View Demos →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-32">
        <motion.div
          variants={staggerChildren(0.15)}
          initial="hidden"
          animate="show"
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div variants={staggerItem}>
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              MotionKit
            </h1>
          </motion.div>
          <motion.p
            variants={staggerItem}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
          >
            A modern, flexible animation + UI component library for React using Framer Motion.
            Build beautiful, animated interfaces in minutes.
          </motion.p>
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap gap-4 justify-center"
          >
            <MotionButton
              variant="primary"
              size="lg"
              preset="scaleUp"
              delay={0.5}
            >
              Get Started →
            </MotionButton>
            <MotionButton
              variant="outline"
              size="lg"
              preset="scaleUp"
              delay={0.6}
            >
              View on GitHub
            </MotionButton>
          </motion.div>
        </motion.div>

        {/* Installation Code */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.8 }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <div className="bg-gray-900 rounded-xl p-6 shadow-2xl">
            <pre className="text-green-400 font-mono text-sm md:text-base overflow-x-auto">
              <code>npm install motionkit</code>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 pb-32">
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Why MotionKit?
        </motion.h2>
        <motion.div
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={staggerItem}>
              <MotionCard
                preset="none"
                hoverLift={true}
                className="h-full cursor-pointer"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </MotionCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Code Example Section */}
      <section className="container mx-auto px-4 pb-32">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
            Simple & Powerful
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Get started with just a few lines of code
          </p>
          <div className="bg-gray-900 rounded-xl p-8 shadow-2xl overflow-x-auto">
            <pre className="text-gray-100 font-mono text-sm">
              <code>{`import { MotionButton } from 'motionkit/components'
import { fadeInUp } from 'motionkit/core'

function App() {
  return (
    <MotionButton
      preset="fadeInUp"
      delay={0.2}
    >
      Click me! 🚀
    </MotionButton>
  )
}`}</code>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to add motion to your project?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join developers building beautiful, animated interfaces with MotionKit
          </p>
          <MotionButton
            variant="secondary"
            size="lg"
            preset="scaleUp"
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            Get Started Today →
          </MotionButton>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t border-gray-200">
        <div className="text-center text-gray-600">
          <p className="mb-2">
            Built with ❤️ using React, TypeScript, and Framer Motion
          </p>
          <p className="text-sm">
            © 2025 MotionKit. Open source under MIT License.
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
