# Contributing to MotionKit

Thank you for your interest in contributing to MotionKit! We welcome contributions from everyone.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/motionkit.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Workflow

```bash
# Run all packages in dev mode
npm run dev

# Run docs site
npm run docs:dev

# Build all packages
npm run build

# Run tests
npm test

# Lint code
npm run lint
```

## Project Structure

- `packages/core/` - Animation presets and hooks
- `packages/components/` - UI components
- `packages/docs/` - Documentation website
- `examples/` - Example projects

## Adding New Animation Presets

1. Create a new file in `packages/core/src/animations/`
2. Export your animation variants
3. Add exports to `packages/core/src/animations/index.ts`
4. Add documentation in the docs site

Example:
```ts
// packages/core/src/animations/bounce.ts
import { Variants } from 'framer-motion';

export const bounceIn: Variants = {
  hidden: { scale: 0, y: -100 },
  show: {
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 15 }
  },
};
```

## Adding New Components

1. Create a new folder in `packages/components/src/`
2. Create `ComponentName.tsx` and `index.ts`
3. Export from `packages/components/src/index.ts`
4. Add examples to docs

## Code Style

- Use TypeScript for all code
- Follow existing code formatting
- Include JSDoc comments for public APIs
- Use meaningful variable names
- Keep functions small and focused

## Testing

- Write tests for new features
- Ensure all tests pass before submitting
- Test across different browsers if adding components

## Documentation

- Update README.md if adding public APIs
- Add JSDoc comments for functions and components
- Include usage examples in docs site
- Update migration guides if introducing breaking changes

## Pull Request Process

1. Update documentation
2. Ensure all tests pass
3. Update CHANGELOG.md
4. Submit PR with clear description
5. Link any related issues

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn

## Questions?

Open an issue or reach out to the maintainer(s).

Thank you for contributing to MotionKit! 🎉
