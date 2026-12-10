# Project guidelines

- Keep one UI package until a separate package is justified. Expose deliberate public APIs from `packages/ui/src/index.ts`.
- Prefer semantic HTML and Base UI over custom behavioral primitives. Build composable, strictly typed, framework-independent components with native props and refs where applicable.
- Use semantic CSS variables and prefixed Tailwind utilities; do not introduce a global reset or product-specific styling. Keep CSS an explicit package import.
- Preserve SSR safety, avoid browser globals at module scope, and add client boundaries only where needed. Verify emitted directives before shipping client-only components.
- Target WCAG 2.2 AA. Test keyboard, focus, accessible names and axe; also perform manual accessibility checks. Automated checks do not prove compliance.
- Place stories and focused unit or browser tests beside components. Use Storybook play functions for interaction examples without duplicating tests unnecessarily.
- Avoid unnecessary runtime dependencies and application-specific logic. Run the workspace checks and both builds before review.
