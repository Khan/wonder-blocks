---
description: Wonder Blocks design system conventions, component patterns, and coding standards
applyTo: "**/*.ts,**/*.tsx"
---

# Wonder Blocks Design System - Frontend Rules

This file provides frontend development instructions for the Wonder Blocks design system.

## Technology Stack

- **Language**: TypeScript (Strict mode enforced)
- **Framework**: React (Functional Components and Hooks)
- **Styling**: CSS Modules (colocated `*.module.css` files) with Wonder Blocks tokens as CSS variables (`@khanacademy/wonder-blocks-tokens`). Aphrodite support is kept temporarily, only for consumer styles passed through `style` props, until consumers are converted to CSS Modules
- **State Management**: Local state (`useState`) and React Context API (`useContext`)
- **Data Fetching**: There should be no data fetching in the design system UI components
- **Routing**: Design system components with link functionality should also support React-Router routes
- **Testing**: Jest, React Testing Library (RTL), `@testing-library/user-event`, Storybook
- **Package Manager**: pnpm

## Coding Conventions

### File & Export Naming

- Use kebab-case for files and directories (e.g., `activity-button.tsx`, `utils.ts`)
- Test files: `*.test.ts(x)`
- Storybook files: `*.stories.tsx`
- PascalCase for React components and types (e.g., `Button`, `type ButtonProps`)
- camelCase for functions, variables, hooks (e.g., `getButtonProps`, `useButtonFunctionality`)

### TypeScript

- Use `strict` mode
- Define clear interfaces/types. Use `type` for props and state, `interface` for shared structures where appropriate
- Use utility types (`Partial`, `Omit`, `Pick`, `Readonly`, etc.)
- Use the `satisfies` operator for type-safe object literals
- Prefer type-only imports: `import type {...}` for types
- **Avoid `any`**; use `unknown` or specific types instead

### React

- **Imports**: Always use `import * as React from "react"` (required for JSX transformation)
- Use functional components and hooks (`useState`, `useEffect`, `useContext`, `useCallback`, `useMemo`)
- Define explicit `Props` types with object destructuring. Pass complex objects/callbacks with stable references (`useCallback`, `useMemo`) if they are dependencies of effects or memoized children
- Keep component state minimal. Lift state up when necessary
- Provide stable `key` props for lists (use item IDs if available)
- Build complex UI by composing smaller Wonder Blocks when possible
- Use `React.forwardRef` when components need to expose DOM refs
- Extract reusable logic into custom hooks (e.g., `useFieldValidation`, `useIsMounted` from `@khanacademy/wonder-blocks-core`)
- Event Handlers: Internal handlers prefixed with `handle` (e.g., `handleClick`), callback props prefixed with `on` (e.g., `onClick`)
- **Don't use `React.FC<Props>`**, use `(props: Props) =>` instead
- **Avoid creating new class components**

**Class to Functional Migration**: When converting class components to functional components, if there is a `componentWillUnmount` method, the corresponding `useEffect` should either not have any dependencies or should call the `isMounted` function returned by `useIsMounted` from `@khanacademy/wonder-blocks-core`.

### Styling (CSS Modules)

- Put component styles in a colocated `*.module.css` file (e.g. `badge.tsx` and `badge.module.css`). **Don't use `StyleSheet.create` from `aphrodite` for Wonder Blocks component styles.** Keep the `StyleType` props: Aphrodite support for consumer styles is temporary, until consumers are converted to CSS Modules
- Use tokens as CSS variables (e.g. `var(--wb-semanticColor-core-background-base)`, `var(--wb-sizing-size_160)`), not raw values. Use `semanticColor` tokens, not primitive `color` tokens
- Don't write `@layer shared`: the build wraps every rule in it
- Use logical properties (`inline-size`, `margin-inline-start`, etc.) for RTL support
- Use the breakpoint custom media queries from `@khanacademy/wonder-blocks-tokens` (e.g. `@media (--wb-breakpoint-mediaQuery-mdOrLarger)`), not hard-coded widths
- See [Styling Wonder Blocks Components](../../__docs__/styling-wonder-blocks-components.mdx) for the full conventions (class names, shared style mixins, generated types and checks). Stylelint (`pnpm lint:css`) enforces most of them

### Adding Tokens

- Work with design: token names and values should match the Figma variables. Confirm with the designer which tokens are finalized, agree on any naming change with them (and ask them to update Figma), and check whether the default (legacy) theme should follow the thunderblocks (SYL Light) theme
- Prefix numeric keys with a non-numeric word so they can be accessed with dot notation instead of brackets (e.g. `sizing.size_010`, not `sizing["010"]`)
- Zero-pad numeric keys to the largest number of digits in the scale (e.g. 3 digits when it goes up to 100: `step_000`, `step_010`, …, `step_100`), like `sizing.size_010` and `border.radius.radius_080`
- If the default theme uses the same values as SYL Light, define them once in the default theme and only override themes that differ (e.g. SYL Dark)
- See `.agents/skills/wonder-blocks/references/adding-tokens.md` for the full guidance and the docs checklist

### Wonder Blocks Usage

- Use `View` from `@khanacademy/wonder-blocks-core` for layout containers instead of plain divs
- Use React's `useId` hook to generate unique ids (not the deprecated `Id` component)
- Use `Heading` and `BodyText` from `@khanacademy/wonder-blocks-typography` for text
- Import Phosphor icons from `@phosphor-icons/core` (e.g., `import plusIcon from "@phosphor-icons/core/regular/plus.svg"`) and use `PhosphorIcon` from `@khanacademy/wonder-blocks-icon`
- **Avoid deprecated components** like `Strut`

### Imports

- Organize imports: React, third-party libs, internal absolute paths (`@khan/`, `@khanacademy/`), relative paths (`./`, `../`)
- Use absolute paths for cross-package imports

### Linting & Formatting

- Strictly adhere to ESLint and Prettier
- The project enforces import order: React, third-party libs, then internal imports
- JSDoc comments for complex functions; TypeScript types preferred over JSDoc type annotations
- **Never remove existing comments** that are used to provide context
- Run `pnpm lint` before submitting changes

## Component Design

### Composition vs Configuration

- **Configuration (Preferred)**: Components accept props that control rendering
  - Example: `Button` has `startIcon` and `endIcon` props rather than children
  - Use when: Precise control over styling, positioning, or behavior of child elements
- **Composition**: Components accept other components as children
  - Example: `SingleSelect` with `OptionItem` components as children
  - Use when: Component contains many similar items or flexibility in structure is needed

### Controlled vs Uncontrolled

- **Controlled**: Parent passes `value` and `onChange` props (e.g., `TextField`, `TextArea`)
- **Uncontrolled**: State lives in the component itself (e.g., `Accordion`)
- **Both**: Support both by making `value` and `onChange` optional (e.g., `Modal`, `Popover`)

### Common Props Patterns

**General Props:**
- `id?: string` - Unique identifier (auto-generated with `useId` if not provided)
- `testId?: string` - Test ID for e2e testing
- `ref?: React.Ref<T>` - Reference to DOM element (use `React.forwardRef`)
- `kind?: string` - Variant type (e.g., `'primary' | 'secondary' | 'tertiary'`)
- `value?: T` - The value of the component (for form components)
- `disabled?: boolean` - Disabled state
- `autoFocus?: boolean` - Focus on page load
- `labels?: CustomLabelsType` - Custom labels that override the built-in strings from `WonderBlocksConfigProvider`
- `initialFocusRef?: Ref | null` - Element to receive initial focus (prefer refs over element ids)

**ARIA-related Props:**
- If a component supports ARIA props, include `AriaProps` type with component props
- `AriaProps` includes: `role`, `aria-label`, `aria-labelledby`, `aria-describedby`, etc.
- Examples: `Breadcrumbs`, `TextField`

**Floating Anchor Props:**
- Add `FloatingReferenceProps` (from `@khanacademy/wonder-blocks-core`) to interactive components that can be the anchor of a `Tooltip` or `Popover`, and pass the `FloatingReferenceAttributeName` attribute along to the element floating content should anchor to (usually the root)
- Needed when the component's ref doesn't point at that element (e.g. `Switch` and `Choice`, whose ref is the inner `<input>`). Components whose ref already points at their root (e.g. `DetailCell`, `ActionItem`) add it too, for consistency
- Launchers pass it to the opener they render (e.g. `ModalLauncher`)
- Don't add it to non-interactive components (e.g. `Banner`, typography, layout). Keyboard users can't focus them, so they'd never reach the tooltip; anchor it to an interactive element inside them instead

**Styling Props:**
- `style?: StyleType` - Custom styles for root element
- `styles?: {root?, icon?}` - Custom styles for multiple elements
- `size?: SizeUnion` - Component size (e.g., `'small' | 'medium' | 'large'`)
- `animated?: boolean` - Enable animations (defaults to `false`)
- `icon?: ReactElement` - Supports both PhosphorIcon and Icon components

**Event Handler Props:**
- `onChange?: (value: T) => void` - Value change (uses value, not event)
- `onClick`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur` - Standard React event handlers with appropriate event types

**Validation Props (Form Components):**
- `validate?: (value: T) => string | null | void` - Returns error message or null
- `onValidate?: (errorMessage: string | null) => void` - Validation callback
- `error?: boolean` - Error state

**Navigation Props (Link Components):**
- `href?: string` - URL to navigate to
- `target?: string` - Where to open link (e.g., `"_blank"`)

## Component Implementation Patterns

### Component States

**Disabled State:**
- Use `aria-disabled` attribute instead of `disabled` to keep components focusable
- Apply `cursor: not-allowed` for disabled elements
- Allow disabled elements to receive focus and blur events
- Consider focused state in combination with disabled
- **Don't use the `disabled` attribute** (it removes from focus order)

**Focused State:**
- Use `:focus-visible` instead of `:focus` for focus indicators
- Use the `--wb-focus-visible` mixin from `@khanacademy/wonder-blocks-styles/focus-styles.css`
- Consider focused state in combination with other states
- **Avoid using `box-shadow`** for focus indicators

**Other States:**
- **Hover**: Style appropriately; consider in combination with other states
- **Active/Pressed**: Use CSS `:active` pseudo-class instead of JavaScript state tracking
- **Readonly**: Prevent editing but allow focus and selection
- **Error/Invalid**: Provide clear visual indication of validation errors
- **Browser Inconsistencies**: Test across browsers; use CSS normalization where needed

Use CSS pseudo-classes (`:hover`, `:focus-visible`, `:active`) for state styling instead of JavaScript state tracking. This enables browser dev tools debugging and Storybook Pseudo States add-on for visual regression tests.

### Error Handling

- Make sure undefined / null values are handled

### Performance

- Evaluate for unnecessary renders
- Ensure event listeners are removed when component unmounts
- Bundle size increases should be reasonable
- Use `useCallback` and `useMemo` to stabilize references passed to child components
- Use `React.memo` sparingly and only when profiling shows benefit
- Avoid premature optimization - measure first

## Accessibility (a11y)

- Use semantic HTML or appropriate ARIA roles/attributes
- Ensure keyboard navigation and focus indicators work correctly
- Use `aria-disabled` instead of `disabled` attribute
- Prefer visual text for accessible names; use `aria-label` or `aria-labelledby` where necessary
- Animations disabled by default, enabled with `animated` prop
- Components must work with screen readers and keyboard navigation
- Document accessibility guidelines in Storybook

**Reference patterns:**
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [Inclusive Components](https://inclusive-components.design/)
- [A11Y Style Guide](https://a11y-style-guide.com/)
- [MagentaA11y](https://www.magentaa11y.com/)

**Testing tools:**
- Storybook Accessibility addon
- Unit tests with `jest-axe` and `.toHaveNoA11yViolations` matcher
- [Axe DevTools](https://www.deque.com/axe/devtools/) browser extension

## Internationalization (i18n)

- Components may have built-in labels for error messages, aria-labels, or screen reader announcements
- Built-in labels come from `WonderBlocksConfigProvider` (`@khanacademy/wonder-blocks-config`); read them with `useWonderBlocksI18n()`
- The consuming app provides translations and locale via the provider; defaults to English (`defaultStringsEn`)
- Don't hard-code English strings; add new built-in labels to `packages/wonder-blocks-config/src/strings.ts` (`WonderBlocksStrings` type, `strings` with translator `context`, `defaultStringsEn`)
- Defaults always come from the provider; `labels` is only an override
- Consider whether each label needs an override: add one when wording depends on usage. Resolve as `labels?.x || strings.y`
- Use logical CSS properties for RTL layouts

## Theming

- Use semantic color tokens from `@khanacademy/wonder-blocks-tokens` (e.g., `semanticColor.core.background.base`)
- Ensure color tokens make semantic sense for their usage (e.g., use `semanticColor.interactive.primary` for primary interactive elements)

## Package Structure

```
packages/wonder-blocks-*/
├── src/
│   ├── index.ts              # Package entry point (exports public API)
│   ├── components/
│   │   ├── component-name.tsx
│   │   └── __tests__/
│   │       └── component-name.test.tsx
│   └── util/
│       ├── utils.ts
│       └── utils.types.ts
└── package.json
```

- Stories: `__docs__/*.stories.tsx` (root `__docs__` folder)
- Export components as **named exports** (not default exports)

## Commands

| Command | Description |
|---------|-------------|
| `pnpm start` | Start dev server (Storybook) |
| `pnpm install` | Install/update dependencies |
| `pnpm build` | Build all packages |
| `pnpm lint` | Lint check |
| `pnpm typecheck` | Type check |
| `pnpm test` | Run tests |
| `pnpm build:storybook` | Build Storybook |
| `pnpm dev` | Run custom CSS bundling |
| `pnpm test:storybook` | Run Storybook tests with a11y checks |

**Don't use `pnpx` or `npx` to run commands.**

## Versioning & Publishing

Wonder Blocks follows [Semantic Versioning 2.0.0](https://semver.org/):

| Version | When to Use | Example |
|---------|-------------|---------|
| **Major** (`X.0.0`) | Breaking changes | Renaming a prop from `enabled` to `disabled` |
| **Minor** (`0.X.0`) | New features (backward compatible) | Adding a new `error` prop |
| **Patch** (`0.0.X`) | Bug fixes, internal changes | Fixing border color, upgrading dependencies |

**Changesets:**
- Create with `pnpm changeset`
- For non-consumer changes (tests, stories, tooling): `pnpm changeset --empty`

Don't hesitate to bump major or minor versions when appropriate—following semver correctly is more valuable than trying to minimize version number changes.

## Pull Requests for New Components

Break into smaller PRs:
1. Basic skeleton and HTML attributes
2. States (hover, focus, pressed, disabled)
3. Specific features with more logic (e.g., validation)

Include documentation and accessibility docs as implemented.

## Draft Pull Requests

If a pull request isn't ready for review, open it as a draft from the start (`gh pr create --draft`, or `draft: true` in the API). Don't open it as ready and convert it to a draft afterwards: `CODEOWNERS` requests a review from `@Khan/wonder-blocks` as soon as a non-draft PR is opened, and converting it later doesn't undo the notification.

## Cross-Platform Rule Synchronization

**CRITICAL: Keep AI assistant rules in sync across platforms.**

This project maintains rules for multiple AI assistants. When updating these instruction files, also update the corresponding files for other platforms:

| Copilot File | Cursor File | Claude File |
|--------------|-------------|-------------|
| `.github/instructions/frontend-rules.instructions.md` | `.cursor/rules/general.mdc` | `CLAUDE.md` |
| `.github/instructions/storybook.instructions.md` | `.cursor/rules/storybook.mdc` | `CLAUDE.md` (Storybook section) |
| `.github/instructions/unit-tests.instructions.md` | `.cursor/rules/unit-tests.mdc` | `CLAUDE.md` (Jest section) |

**When making rule changes:**

1. Make the change in this Copilot `.instructions.md` file
2. Apply the same change to the corresponding `.cursor/rules/*.mdc` file for Cursor
3. Update `CLAUDE.md` if the change affects general guidance or major sections

**Keep content semantically equivalent:**

- The exact formatting may differ between platforms
- The core rules and guidance should remain consistent
- Cursor rules use YAML frontmatter; Copilot instructions use standard Markdown
- `CLAUDE.md` is a consolidated file with all major rules

**Never update only one platform's rules** - this causes inconsistent behavior between AI assistants.

## Best Practices Summary

1. **TypeScript**: Use strict mode, avoid `any`, prefer type-only imports
2. **React**: Use functional components and hooks, avoid `React.FC`
3. **Styling**: Use CSS Modules with semantic color tokens; don't use `StyleSheet.create` in components
4. **Accessibility**: Use `aria-disabled` instead of `disabled`, ensure keyboard navigation works
5. **Components**: Small, single-responsibility, with proper TypeScript types
6. **Props**: Follow common patterns (`id`, `testId`, `disabled`, `onChange`, etc.)
7. **States**: Use CSS pseudo-classes for hover/focus/active styling
8. **Documentation**: JSDoc comments for props, Storybook stories for examples
9. **Testing**: Jest + RTL for behavior, Storybook for visual regression
10. **Tokens**: Use `semanticColor`, `font`, and `sizing` tokens from `@khanacademy/wonder-blocks-tokens` (as `var(--wb-…)` in CSS)
