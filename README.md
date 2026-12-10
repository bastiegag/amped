# Amped UI

A framework-agnostic React design-system foundation. The single UI package contains a neutral, token-driven reference theme and one illustrative Button, not a finished component catalogue.

## Development

Use Node.js 24 and Corepack: `corepack enable`, then `pnpm install --frozen-lockfile`. Run `pnpm storybook` to develop components.

| Command                             | Purpose                                               |
| ----------------------------------- | ----------------------------------------------------- |
| `pnpm dev` / `pnpm storybook`       | Start Storybook                                       |
| `pnpm build`                        | Build the UI package                                  |
| `pnpm build:storybook`              | Build Storybook                                       |
| `pnpm lint`                         | Check source and configuration                        |
| `pnpm format` / `pnpm format:check` | Format / verify formatting                            |
| `pnpm typecheck`                    | Check TypeScript                                      |
| `pnpm test`                         | Run unit, browser, and Storybook tests                |
| `pnpm test:unit`                    | Run pure unit tests                                   |
| `pnpm test:browser`                 | Run Chromium interaction and axe tests                |
| `pnpm test:stories`                 | Run Storybook play functions and accessibility checks |
| `pnpm check`                        | Run all checks and builds                             |

Install Chromium once with `pnpm exec playwright install chromium` (Linux CI also needs `--with-deps`).

## Consumption

The package exports ESM, declarations, and a precompiled stylesheet. Import `@amped/ui/styles.css` once in the application, then import components from `@amped/ui`. Tailwind is not required in the consuming application. Override the documented CSS custom properties after the stylesheet, or apply `data-ui-theme="dark"` to an ancestor. Use `data-ui-theme="light"` for a nested light scope. No global color scheme or reset is included.

For Next.js App Router, import the stylesheet in the root layout; interactive callers belong in a client component. The current Button has no intrinsic client-only behavior and can render on the server. Validate future client entry points and their emitted directives in an actual Next.js build before publishing.

See [architecture](docs/ARCHITECTURE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md), [contributing](docs/CONTRIBUTING.md), and the [roadmap](docs/ROADMAP.md).
