# Testing

Use `pnpm test:unit` for pure utilities and state transformations. Use `pnpm test:browser` for real Chromium rendering, keyboard and focus behavior, forms, and axe checks; add Firefox and WebKit instances when needed. `pnpm test:stories` runs Storybook play functions and the accessibility addon with violations configured as errors. Put each behavior in the most appropriate environment instead of duplicating tests.

Install Chromium with `pnpm exec playwright install chromium` or `pnpm exec playwright install --with-deps chromium` in Linux CI. `pnpm test` runs all three suites. Manual accessibility checks remain required: see [ACCESSIBILITY.md](ACCESSIBILITY.md). Playwright is used only as Vitest's browser provider, not as a separate E2E framework.

For distribution validation, build the package, inspect exports and CSS, render its ESM entry with `react-dom/server`, and eventually validate hydration in real Vite and Next.js consumer applications.
