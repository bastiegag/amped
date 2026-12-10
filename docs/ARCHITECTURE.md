# Architecture

The workspace has one package, `@amped/ui`, and a Storybook application. Foundations hold semantic tokens and reference themes; primitives are reserved for reusable behavior that native HTML or Base UI cannot already provide; components compose those pieces. Hooks and utilities remain internal unless explicitly exported. Do not introduce more packages until there is a concrete need.

The public surface is `src/index.ts`; avoid imports from internal paths. Button is a validation example, not a settled API. Base UI is the preferred headless dependency for complex interactions, and Lucide React is the preferred icon source when icons are actually needed; neither is installed before a component needs it.

## Styling and distribution

The package emits ESM, declarations, `styles.css`, and standalone `tokens.css`. JavaScript dependencies are external, React and React DOM are peers, and CSS is marked as a side effect. Consumers import `@amped/ui/styles.css` explicitly and do not need Tailwind. It contains prefixed `ui:` utilities and no Tailwind preflight. Tailwind scans production components and primitives, excluding stories, tests, and fixtures; it never scans consumer code. Storybook loads its stories and their styling in its own Vite build. The tokens-only export is useful for custom integrations. Avoid loading both unnecessarily.

Prefer prefixed Tailwind utilities and CVA for component styling, using semantic design tokens rather than hardcoded values. Foundations contain shared tokens and styling infrastructure only; keep them independent of components. When component-specific CSS is necessary, colocate it with that component and ensure the package build includes it. Components expose `className`, variants, native props, and composition for extension. Custom classes must provide their own CSS; only production component and primitive utilities are compiled. `cn` merges both ordinary and `ui:`-prefixed Tailwind classes.

## Tokens and themes

All public custom properties are prefixed `--ui-`. Palette primitives are `--ui-primitive-{color}-{step}`; prefer semantic properties in components. The neutral scale runs from 0 (white) to 900 (near black). Reference themes map semantic colors to primitives. Add component-specific tokens only when a component genuinely needs a distinction not expressed by a shared token.

| Family     | Public properties and intended use                                                                                                                                                                                                    |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Color      | `background`/`foreground` for page surfaces, `surface`/`surface-foreground` for raised surfaces, `border` for boundaries, `primary` and `secondary` with `-foreground`, `-hover`, and `-active` for interactive fills.                |
| Status     | `success`, `warning`, `error`, `info` are foreground colors on `background` or `surface`; pair them with text or icons, not color alone.                                                                                              |
| Focus      | `focus`, `focus-width`, `focus-offset` define the visible outline. Verify contrast against the adjacent surface when customizing.                                                                                                     |
| Typography | `font-sans`, `font-mono`, `font-size-{sm,base,lg,xl}`, `font-weight-{regular,medium,bold}`, `line-height-{normal,tight}`. Button uses `font-sans`, `font-weight-medium`, `line-height-normal` and `font-size-sm` or `font-size-base`. |
| Layout     | `spacing` is the shared spacing unit; multiply it for each step. `radius-{sm,control,lg,full}` and `elevation-{1,2}` cover shape and shadow.                                                                                          |
| Responsive | `sm`, `md`, `lg`, and `xl` are compile-time Tailwind breakpoints at 40, 48, 64, and 80rem. They are not runtime CSS tokens; changing them requires rebuilding the distributed stylesheet.                                             |
| Motion     | `motion-duration`, `motion-duration-slow`, `motion-easing`. Button suppresses its transition for `prefers-reduced-motion: reduce`.                                                                                                    |
| Stacking   | `z-{dropdown,sticky,overlay,dialog,tooltip}` reserve increasing stacking levels.                                                                                                                                                      |

Light tokens are the `:root` default, without setting a global `color-scheme`. `[data-ui-theme="dark"]` selects the dark reference theme; `[data-ui-theme="light"]` restores light inside a dark scope. Theme boundaries can be nested in either direction. Only explicit boundaries set `color-scheme` and affect native controls within them; they do not set text or background styles. Applications choose where to apply `background` and `foreground`. Migrate existing `.dark` Amped theme boundaries to `data-ui-theme="dark"`; generic application classes no longer activate Amped themes.

Use `calc(var(--ui-spacing) * N)` for spacing step N. Button utilities use the same unit at the component, so overriding `--ui-spacing` on any ancestor affects both the component and expressions evaluated within that scope. Replace the former `--ui-space-N` properties with these expressions. Deriving aliases at `:root` would resolve them there, making them insensitive to nested unit overrides.

Runtime tokens are CSS custom properties that applications can override after loading CSS or within a theme scope. Tailwind mappings expose these values to prefixed utilities. Breakpoints are different: they are compiled into media queries and cannot be changed by runtime CSS overrides. Keep the mapping centralized in `foundations/styles.css`; do not rely on unrelated Tailwind defaults for colors, typography, radius, elevation, stacking, motion, or focus.

Override semantic values after the package stylesheet at `:root` for an application theme, or on an element for a local override. A theme boundary deliberately resets semantic colors, so apply overrides on that boundary or below it. Primitive aliases are resolved where semantic properties are declared: to override a primitive for a subtree, place it on the theme boundary itself (or redeclare the affected semantic properties there). For example:

```css
[data-ui-theme="light"].brand {
  --ui-primary: #005a45;
  --ui-primary-hover: #004536;
  --ui-primary-active: #00372b;
  --ui-primary-foreground: #fff;
  --ui-focus: #005a45;
}
```

Custom themes must supply accessible color combinations for every state and adjacent surface. The reference themes target at least 4.5:1 for text and 3:1 for borders and focus against the reference background and surface. Disabled Button uses opacity and does not respond to hover or active; disabled controls are exempt from contrast requirements. Focus indicators may need additional treatment on custom adjacent colors. Reduced motion, forced colors, contrast, keyboard behavior and screen readers require manual verification alongside automated tests.

Future overlays that render through portals (including Dialog, Select, Popover, and Tooltip) must preserve the originating scope's `data-ui-theme` and semantic token overrides. Prefer a portal container within the active themed boundary. If the portal must render elsewhere, explicitly propagate the theme and any local token overrides to its portal container so the overlay does not silently inherit the document defaults. Cover this behavior when adding the overlay.

Source distribution through a future shadcn-compatible registry would require consumers to compile Tailwind utilities and supply the tokens. No registry or publishing is implemented. No global reset is enabled by default.

## React and Next.js

Avoid framework-specific APIs, browser globals at module scope, and nondeterministic render output. Use native HTML and server-compatible components where possible. Add `"use client"` only to modules that need client behavior. Before introducing one, configure and verify the build preserves the directive at its public entry point; the current bundle has no client-only entry points. Server rendering alone is not a substitute for a Next.js App Router build and hydration test.

Before release, exercise the packed package in both a React + Vite application and a Next.js App Router application: import CSS, render on the server, hydrate, interact, switch themes, verify custom tokens and check for duplicate React instances. These integration playgrounds are planned, not provided here.
