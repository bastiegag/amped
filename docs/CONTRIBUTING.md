# Contributing

Use Node 24, Corepack and the lockfile. Run `pnpm check` before requesting review. Keep changes focused, document public behavior and note manual accessibility results and unverified cases in the pull request.

Components live in `components/ComponentName/` with `ComponentName.tsx`, `index.ts`, stories and only the tests needed for that component. Use PascalCase components and camelCase props and events; mirror native attributes and events. Keep types near the implementation, forward refs where relevant, and export only intentional public APIs from the package entry. Prefer composition and compound components where appropriate over configuration-heavy wrappers.

Use consistent `variant` and `size` names. For stateful components support controlled and uncontrolled usage where meaningful, without switching modes unexpectedly. Reuse Base UI or native semantics rather than duplicating behavior. Apply tokens and allow `className` customization; do not hardcode a product identity.

## Definition of done

As applicable: typed public API, consistent composition and naming, semantic accessibility, keyboard and focus behavior, themes and responsive layout, SSR safety, automated accessibility and behavior tests, manual accessibility validation, documented variants and states, stories, no business-specific or unnecessary dependencies, and successful CI. Refer to [TESTING.md](TESTING.md) and [ACCESSIBILITY.md](ACCESSIBILITY.md).
