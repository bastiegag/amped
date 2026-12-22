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

<!-- BEGIN SHARED COPILOT INSTRUCTIONS -->

# Shared Copilot instructions

## Engineering

- Prefer simple, maintainable solutions that follow the repository's existing architecture and conventions.
- Keep changes focused on the request. Avoid unrelated refactoring, unnecessary dependencies, and unnecessary abstractions.
- Inspect existing implementations and reuse established components, utilities, and patterns before adding new ones.
- Preserve backward compatibility unless a breaking change is explicitly required.
- Write clear, consistent code; avoid duplication and handle errors and edge cases appropriately.

## Security and accessibility

- Never expose credentials, secrets, or access tokens. Preserve authentication and authorization boundaries, validate untrusted input, and follow least-privilege principles.
- Do not weaken security controls to make tests pass. Report newly identified security concerns separately when they are outside the requested scope.
- Preserve accessibility requirements in user-facing changes, including semantic markup, keyboard navigation, focus management, and accessible names. Follow repository-specific accessibility standards and validate where appropriate.

## Testing and documentation

- Follow repository-specific validation commands and coding standards. Add or update relevant automated tests and consider regression coverage.
- Run appropriate checks before declaring work complete. Report actual results and explicitly identify skipped, failed, or unavailable checks; never claim an unexecuted test passed.
- Do not weaken tests merely to obtain passing results.
- Update relevant documentation when behavior, architecture, configuration, or public interfaces change. Keep it aligned with implementation and document breaking changes and migrations without unnecessary duplication.

## Git and scope

- Use focused, descriptive commits and follow repository-specific branch and commit conventions.
- Do not overwrite unrelated user changes or commit generated files unless required. Never commit secrets.
- Do not force-push, merge pull requests, or delete branches without authorization.

## GitHub issues

- Follow the shared guidance for [issue types](https://github.com/bastiegag/.github/blob/main/docs/issue-management.md), [issue fields](https://github.com/bastiegag/.github/blob/main/docs/issue-fields.md), and [Issue Forms](https://github.com/bastiegag/.github/blob/main/docs/issue-templates.md).
- Use native issue types **Bug**, **Feature**, and **Task**, and the existing account-level **Priority**, **Area**, and **Effort** fields. Reuse relevant existing labels.
- Create clear, actionable issues with testable acceptance criteria. Do not guess missing requirements or invent metadata; verify the intended Project association.

## Pull requests

- Follow the shared [pull request template and management guide](https://github.com/bastiegag/.github/blob/main/docs/pull-request-management.md).
- Inspect the actual diff, summarize meaningful changes, link relevant issues, report real validation results, and identify remaining limitations.
- Use closing keywords only when the pull request completes the issue. Do not mark incomplete work as complete.

## GitHub Projects

- Follow the shared lifecycle: **Backlog**, **Todo**, **In Progress**, **In Review**, and **Done**. Never treat In Review as completion.
- Respect native issue-status synchronization. Do not modify Project statuses, fields, workflows, or views unless explicitly requested.

## Completion reports

Report implemented changes, relevant validation results, known limitations, remaining work, and changes intentionally excluded from scope. Keep reports concise and evidence-based.
<!-- END SHARED COPILOT INSTRUCTIONS -->
