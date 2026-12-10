# Accessibility

Target WCAG 2.2 AA; automated checks alone cannot establish compliance. Use semantic HTML and native behavior first, accessible names and explicit form labels, and ARIA only when needed. Associate errors and descriptions with their controls. Disabled and loading states must communicate state without losing essential information.

Support keyboard operation, logical focus order and focus management, and visible focus indicators. Overlays must manage focus, dismissal, and return focus appropriately. Verify screen readers, text and non-text contrast, touch target size, responsive zoom, forced colors/high contrast, and reduced motion. Do not rely on color alone.

Each component needs automated axe checks where applicable and manual verification using keyboard, screen reader, zoom, contrast, forced colors, reduced motion and touch at relevant viewport sizes. Record manual checks in the pull request. Consult WCAG 2.2 for applicable exceptions and success criteria.
