# Architecture

The workspace has one package, `@amped/ui`, and a Storybook application. Foundations hold semantic tokens and reference themes; primitives are reserved for reusable behavior that native HTML or Base UI cannot already provide; components compose those pieces. Hooks and utilities remain internal unless explicitly exported. Do not introduce more packages until there is a concrete need.

The public surface is `src/index.ts`; avoid imports from internal paths. Button is a validation example, not a settled API. Base UI is the preferred headless dependency for complex interactions, and Lucide React is the preferred icon source when icons are actually needed; neither is installed before a component needs it.

## Styling and distribution

The package emits ESM, declarations, `styles.css`, and standalone `tokens.css`. JavaScript dependencies are external, React and React DOM are peers, and CSS is marked as a side effect. Consumers import `@amped/ui/styles.css` explicitly and do not need Tailwind. It contains prefixed `ui:` utilities and no Tailwind preflight. Token defaults live on `:root`, with dark overrides under `.dark`; override `--ui-*` properties after the stylesheet or on a nearer ancestor. The tokens-only export is useful for custom integrations. Avoid loading both unnecessarily.

Use semantic variables for colors, focus, typography, spacing, radius, elevation, motion, and stacking. Components expose `className`, variants, native props, and composition for extension. Custom classes must provide their own CSS; only utilities used by the package are compiled. `cn` merges both ordinary and `ui:`-prefixed Tailwind classes.

Source distribution through a future shadcn-compatible registry would require consumers to compile Tailwind utilities and supply the tokens. No registry or publishing is implemented. No global reset is enabled by default.

## React and Next.js

Avoid framework-specific APIs, browser globals at module scope, and nondeterministic render output. Use native HTML and server-compatible components where possible. Add `"use client"` only to modules that need client behavior. Before introducing one, configure and verify the build preserves the directive at its public entry point; the current bundle has no client-only entry points. Server rendering alone is not a substitute for a Next.js App Router build and hydration test.

Before release, exercise the packed package in both a React + Vite application and a Next.js App Router application: import CSS, render on the server, hydrate, interact, switch themes, verify custom tokens and check for duplicate React instances. These integration playgrounds are planned, not provided here.
