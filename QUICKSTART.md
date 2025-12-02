# MotionKit Quick Start Guide 🚀

Get up and running with MotionKit in 5 minutes!

## Step 1: Installation

```bash
npm install
```

This installs all dependencies for the monorepo.

## Step 2: Run the Development Server

```bash
npm run dev
```

This starts all packages in development mode:
- Core package watching for changes
- Components package watching for changes
- Docs site running at http://localhost:3000

## Step 3: View the Documentation Site

Open your browser and visit:
```
http://localhost:3000
```

You'll see the beautiful MotionKit landing page with live animations!

## Step 4: Explore the Code

### Core Animations
Check out the animation presets:
```
packages/core/src/animations/
```

Try modifying `fade.ts`:
```typescript
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 } // Change this!
  },
};
```

### Components
Explore the animated components:
```
packages/components/src/
```

Modify the Button component:
```
packages/components/src/Button/Button.tsx
```

### Documentation Site
The docs site uses all the animations:
```
packages/docs/src/app/page.tsx
```

## Step 5: Build Everything

When you're ready to build for production:

```bash
npm run build
```

This creates optimized builds of all packages.

## Common Tasks

### Run Only the Docs Site
```bash
npm run docs:dev
```

### Build a Single Package
```bash
cd packages/core
npm run build
```

### Add a New Animation Preset

1. Create a new file in `packages/core/src/animations/`
2. Export your variants
3. Add to `packages/core/src/animations/index.ts`
4. Rebuild: `cd packages/core && npm run build`

Example:
```typescript
// packages/core/src/animations/bounce.ts
import { Variants } from 'framer-motion';

export const bounceIn: Variants = {
  hidden: { scale: 0, y: -100 },
  show: {
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15
    }
  },
};
```

### Add a New Component

1. Create folder in `packages/components/src/YourComponent/`
2. Create `YourComponent.tsx` and `index.ts`
3. Export from `packages/components/src/index.ts`
4. Rebuild: `cd packages/components && npm run build`

## Project Structure Overview

```
motionkit/
├── packages/
│   ├── core/           → Animation presets & hooks
│   ├── components/     → UI components
│   └── docs/          → Documentation site (Next.js)
├── examples/          → Example projects
└── README.md         → Full documentation
```

## Using MotionKit in Your Own Project

Once built, you can use MotionKit in your projects:

```tsx
import { motion } from 'framer-motion';
import { fadeInUp, scaleIn } from '@motionkit/core';
import { MotionButton, MotionCard } from '@motionkit/components';

function MyApp() {
  return (
    <div>
      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="show"
      >
        Hello MotionKit!
      </motion.h1>

      <MotionButton preset="scaleIn" delay={0.2}>
        Click Me
      </MotionButton>

      <MotionCard preset="fadeInUp" delay={0.4} hoverLift>
        <h2>Beautiful Card</h2>
        <p>With built-in animations</p>
      </MotionCard>
    </div>
  );
}
```

## Troubleshooting

### Port Already in Use
If port 3000 is taken:
```bash
cd packages/docs
npm run dev -- -p 3001
```

### Build Errors
Clear and rebuild:
```bash
# Remove all node_modules and dist folders
rm -rf node_modules packages/*/node_modules packages/*/dist

# Reinstall and rebuild
npm install
npm run build
```

### TypeScript Errors
Make sure you've built the packages:
```bash
npm run build
```

## Next Steps

1. ✅ Read the full [README.md](./README.md)
2. ✅ Check out [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
3. ✅ Explore the [examples/](./examples/) directory
4. ✅ Read [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute
5. ✅ Customize animations and make it your own!

## Quick Reference

### Available Animation Presets
- Fade: `fadeIn`, `fadeInUp`, `fadeInDown`, `fadeInLeft`, `fadeInRight`
- Slide: `slideLeft`, `slideRight`, `slideUp`, `slideDown`
- Scale: `scaleIn`, `scaleOut`, `springPop`, `scaleUp`
- Rotate: `rotateIn`, `rotateOut`, `flipIn`, `flipOut`
- Blur: `blurIn`, `blurOut`, `blurSlideUp`
- Stagger: `staggerChildren()`, `staggerItem`

### Available Components
- `MotionButton` - Animated button with variants
- `MotionCard` - Card with hover effects
- `MotionModal` - Animated modal dialog
- `MotionAccordion` - Expandable sections

### Available Hooks
- `usePrefersReducedMotion()` - Detect reduced motion preference
- `useMotionPreset(name, options)` - Customize presets
- `useStagger(config)` - Stagger animations
- `useScrollAnimation(options)` - Scroll-triggered animations
- `useCursorFollow(options)` - Cursor following effect

## Need Help?

- 📖 Read the [README.md](./README.md)
- 🐛 Open an issue on GitHub
- 💬 Check [CONTRIBUTING.md](./CONTRIBUTING.md)

---

Happy animating! ✨
