# Project guidelines

- Keep one UI package until a separate package is justified. Expose deliberate public APIs from `packages/ui/src/index.ts`.
- Prefer semantic HTML and Base UI over custom behavioral primitives. Build composable, strictly typed, framework-independent components with native props and refs where applicable.
- Use semantic CSS variables and prefixed Tailwind utilities; do not introduce a global reset or product-specific styling. Keep CSS an explicit package import.
- Prefer prefixed Tailwind utilities and CVA for component styling, using semantic design tokens rather than hardcoded values. Keep foundations free of component-specific styling; colocate necessary component CSS with its component.
- Production Tailwind source discovery must exclude Storybook stories, tests, and fixtures. Storybook development styling is handled by its own build.
- When adding overlays that render through portals, preserve the originating scoped theme and semantic token overrides by keeping the portal under the themed boundary or explicitly propagating its theme and overrides.
- Preserve SSR safety, avoid browser globals at module scope, and add client boundaries only where needed. Verify emitted directives before shipping client-only components.
- Target WCAG 2.2 AA. Test keyboard interactions through real browser user interaction (for example, tab navigation), verify visible focus and accessible names, and run axe; also perform manual accessibility checks. Automated checks do not prove compliance.
- Place stories and focused unit or browser tests beside components. Use Storybook play functions for interaction examples without duplicating tests unnecessarily.
- Avoid unnecessary runtime dependencies and application-specific logic. Run the workspace checks and both builds before review.
