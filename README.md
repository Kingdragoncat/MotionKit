# MotionKit 🎨

A modern, flexible animation + UI component library for React using Framer Motion.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

## ✨ Features

- **20+ Animation Presets** - Ready-to-use animations: fade, slide, scale, rotate, blur and more
- **Beautiful Components** - Polished UI components with built-in motion (Button, Card, Modal, Accordion)
- **TypeScript First** - Fully typed for excellent DX and IntelliSense support
- **Powerful Hooks** - Custom hooks for scroll animations, stagger effects, and accessibility
- **Lightweight** - Built on Framer Motion with minimal bundle size impact
- **Accessible** - Respects `prefers-reduced-motion` and includes ARIA labels
- **Production Ready** - Used in real-world projects

## 📦 Installation

```bash
npm install motionkit
# or
yarn add motionkit
# or
pnpm add motionkit
```

## 🚀 Quick Start

### Animation Presets

```tsx
import { motion } from 'framer-motion';
import { fadeInUp, scaleIn, slideLeft } from '@motionkit/core';

function App() {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="show"
    >
      <h1>Hello, MotionKit! 👋</h1>
    </motion.div>
  );
}
```

### Animated Components

```tsx
import { MotionButton, MotionCard } from '@motionkit/components';

function App() {
  return (
    <div>
      <MotionButton
        preset="fadeInUp"
        delay={0.2}
        variant="primary"
      >
        Click me! 🚀
      </MotionButton>

      <MotionCard
        preset="scaleIn"
        delay={0.4}
        hoverLift={true}
      >
        <h2>Beautiful Card</h2>
        <p>With built-in animations</p>
      </MotionCard>
    </div>
  );
}
```

### Hooks

```tsx
import { useScrollAnimation, useStagger } from '@motionkit/core';
import { motion } from 'framer-motion';

function ScrollAnimatedSection() {
  const { ref, animate } = useScrollAnimation({ once: true });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={animate}
      variants={fadeInUp}
    >
      <h2>Animates when scrolled into view</h2>
    </motion.div>
  );
}
```

## 📚 Animation Presets

### Fade Animations
- `fadeIn` - Simple fade in
- `fadeInUp` - Fade in from bottom
- `fadeInDown` - Fade in from top
- `fadeInLeft` - Fade in from left
- `fadeInRight` - Fade in from right
- `fadeOut` - Fade out

### Slide Animations
- `slideLeft` - Slide from right
- `slideRight` - Slide from left
- `slideUp` - Slide from bottom
- `slideDown` - Slide from top

### Scale Animations
- `scaleIn` - Scale up with fade
- `scaleOut` - Scale down with fade
- `scaleUp` - Subtle scale up
- `springPop` - Spring-based pop effect

### Rotate Animations
- `rotateIn` - Rotate in with fade
- `rotateOut` - Rotate out with fade
- `flipIn` - 3D flip in
- `flipOut` - 3D flip out

### Blur Animations
- `blurIn` - Blur to clear
- `blurOut` - Clear to blur
- `blurSlideUp` - Blur with slide

### Stagger Animations
- `staggerChildren(delay)` - Stagger child animations
- `staggerItem` - Item to use with stagger container
- `staggerFadeIn` - Stagger with fade
- `staggerSlideIn` - Stagger with slide

## 🎨 Components

### MotionButton

```tsx
<MotionButton
  variant="primary" // primary | secondary | outline | ghost
  size="md"         // sm | md | lg
  preset="fadeInUp" // Animation preset
  delay={0.2}       // Delay before animation
>
  Click me!
</MotionButton>
```

### MotionCard

```tsx
<MotionCard
  preset="scaleIn"  // Animation preset
  delay={0.3}       // Delay before animation
  hoverLift={true}  // Lift on hover
  hoverScale={false} // Scale on hover
>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</MotionCard>
```

### MotionModal

```tsx
const [isOpen, setIsOpen] = useState(false);

<MotionModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md" // sm | md | lg | xl
>
  <p>Modal content goes here</p>
</MotionModal>
```

### MotionAccordion

```tsx
<MotionAccordion
  allowMultiple={false}
  defaultOpen={[0]}
  items={[
    {
      title: 'Section 1',
      children: <p>Content for section 1</p>
    },
    {
      title: 'Section 2',
      children: <p>Content for section 2</p>
    }
  ]}
/>
```

## 🪝 Hooks

### usePrefersReducedMotion

```tsx
import { usePrefersReducedMotion } from '@motionkit/core';

function Component() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      Respects user preferences
    </motion.div>
  );
}
```

### useMotionPreset

```tsx
import { useMotionPreset } from '@motionkit/core';

function Component() {
  const preset = useMotionPreset('fadeInUp', {
    delay: 0.2,
    duration: 0.6
  });

  return (
    <motion.div variants={preset} initial="hidden" animate="show">
      Custom preset configuration
    </motion.div>
  );
}
```

### useStagger

```tsx
import { useStagger, staggerItemVariant } from '@motionkit/core';

function List() {
  const containerVariants = useStagger({ staggerDelay: 0.1 });

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show">
      {items.map(item => (
        <motion.div key={item.id} variants={staggerItemVariant}>
          {item.content}
        </motion.div>
      ))}
    </motion.div>
  );
}
```

### useScrollAnimation

```tsx
import { useScrollAnimation } from '@motionkit/core';

function ScrollSection() {
  const { ref, animate } = useScrollAnimation({
    once: true,      // Animate only once
    amount: 0.3      // Trigger when 30% visible
  });

  return (
    <motion.div ref={ref} animate={animate}>
      Animates on scroll
    </motion.div>
  );
}
```

### useCursorFollow

```tsx
import { useCursorFollow } from '@motionkit/core';

function CursorFollower() {
  const { x, y } = useCursorFollow({
    stiffness: 150,
    damping: 20
  });

  return (
    <motion.div
      style={{ x, y }}
      className="cursor-follower"
    />
  );
}
```

## 🏗️ Project Structure

```
motionkit/
├── packages/
│   ├── core/           # Animation presets & hooks
│   ├── components/     # UI components
│   └── docs/          # Documentation site
├── examples/
│   └── landing-page/  # Example landing page
└── README.md
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run all packages in development mode
npm run dev

# Build all packages
npm run build

# Run docs site
npm run docs:dev
```

## 📖 Documentation

Visit our [documentation site](https://motionkit.dev) for:
- Full API reference
- Interactive examples
- Component playground
- Animation gallery
- Migration guides

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on:
- Code of conduct
- Development process
- Submitting pull requests
- Creating issues

## 📄 License

MIT 

Built with Love using React, TypeScript, and Framer Motion

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) - The animation library that powers MotionKit
- [React](https://reactjs.org/) - The UI framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling for components

---

**Star ⭐ this repo if you find it useful!**
