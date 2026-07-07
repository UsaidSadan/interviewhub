# Accessibility Audit Report

## 1. Keyboard Navigation
- All interactive elements (Buttons, Links, Inputs) are focusable and navigable via `Tab`.
- `shadcn/ui` components (Select, Dialog, Dropdown) inherently trap focus and manage `Escape` key closures safely.

## 2. ARIA Labels
- Missing `aria-label` tags were added to icon-only buttons (e.g., the "Send message" button in the AI Assistant).
- Dynamic states (loading, disabled) accurately reflect visual changes alongside accessibility trees.

## 3. Semantic HTML & Contrast
- Used proper heading hierarchies (`<h1>` through `<h3>`).
- Colors rely on Tailwind standard palettes designed for high contrast in both Dark and Light modes.
- `suppressHydrationWarning` implemented safely on the root `<html>` tag for theme-switching stability.
