# @khanacademy/wonder-blocks-floating

## 1.2.0

### Minor Changes

- 5a7d5f6: Add `id`, `role`, `aria-label`, `aria-labelledby` and `aria-describedby` props, applied to the floating element (the root element that renders the background, border and arrow). Setting `role` also wires up the reference element's ARIA attributes with floating-ui's `useRole` (`aria-describedby` for tooltips; `aria-haspopup`, `aria-expanded` and `aria-controls` for dialogs), kept in sync with the floating element's id and open state.

### Patch Changes

- 01c03e0: Document that `Tooltip`, `Popover` and the Dropdown components should be used before reaching for `Floating` directly.

## 1.1.1

### Patch Changes

- Updated dependencies [8b6afd4]
    - @khanacademy/wonder-blocks-core@13.1.1

## 1.1.0

### Minor Changes

- 194944d: - Add `onMouseEnter` and `onMouseLeave` props, called when the pointer enters or leaves the floating element (including its border and arrow).
    - Keep the floating element visible when the reference element is hidden if the floating and reference elements together are taller than the viewport (e.g. on very small screens, at 400% zoom or when pinch-zoomed), so it doesn't disappear while users scroll through it. For `left`/`right` placements, which put the elements side by side, only the taller of the two has to exceed the viewport.

### Patch Changes

- e3d0f64: `Floating` now anchors to the element that receives the `FloatingReferenceAttributeName` attribute when there is one, and only falls back to the element its injected ref is attached to. This lets components whose ref points at an inner element (e.g. `Switch` and `Checkbox`, whose ref points at their `<input>`) anchor a `Popover` to their whole root element. Triggers that pass both to the same element are unaffected.
- 107031d: Export `FloatingReferenceAttributeName` from `wonder-blocks-core`, the attribute floating components (e.g. `Tooltip`, `Popover`) inject into the element they are anchored to. `wonder-blocks-floating` re-exports it from there, so components that don't depend on Floating can pass it to their root element. It also exports the `FloatingReferenceProps` type, for typing that attribute in a component's props.
- Updated dependencies [107031d]
- Updated dependencies [d06a5e6]
    - @khanacademy/wonder-blocks-core@13.1.0
    - @khanacademy/wonder-blocks-tokens@18.4.0

## 1.0.0

### Major Changes

- f52e4cd: Add an `exports` map (`.` and `./css`) and `"sideEffects": ["**/*.css"]` to the package.json. `./css` is the component stylesheet. It's conditional: `import` resolves to `dist/es/index.css` and `require` to `dist/index.css`, the same copy each JS entry already loads, so importing `./css` too doesn't duplicate the CSS.

    **Breaking:** the new `exports` map blocks deep imports such as `@khanacademy/wonder-blocks-core/dist/...`. Import from the package root instead. No deep imports of these packages were found in Khan/frontend or Khan/perseus.

### Minor Changes

- 1611067: Migrate `Floating` from Aphrodite to CSS Modules (WB-2335, CSS Modules Phase 5
  / Wave G). The public component API is unchanged: same props, DOM structure,
  and `styles.root` override.

    - The floating element's surface styles (background, border, radius, shadow,
      minimum size, outline reset) now live in `floating.module.css`. The
      floating-ui position styles and the `visibility` toggle are still applied
      inline.
    - `@khanacademy/wonder-blocks-core` is now declared as a dependency. `Floating`
      already imported it, but because it wasn't declared, the build inlined a
      private copy of core into this package's bundle. Core is now an external
      import, like in every other package.
    - The package now ships `dist/index.css` (auto side-effect import) and marks
      `**/*.css` as `sideEffects`. `aphrodite` is dropped from `peerDependencies`
      (the package no longer imports it).

### Patch Changes

- 9652f57: Load each package's CSS after the CSS of the Wonder Blocks packages it depends
  on. The published JS imported its own `index.css` before its dependencies, so
  bundlers emitted, for example, Button's CSS before Typography's. Both sit in
  `@layer shared` with single-class selectors, so the later `BodyText` rule won and
  Button labels lost their own `font-weight`, `line-height` and `font-size`. The CSS
  import now comes after the dependency imports, matching the source order that
  Storybook already uses.
- c7b0d66: Hide `Floating` (while its reference element is out of view) and `Tooltip`'s bubble (until it's positioned) with a CSS class instead of an inline `visibility` style. Since plain style objects now render as the `style` attribute, the inline style made content inaccessible to Testing Library queries in consumer tests: jsdom has no layout, so floating-ui always reports the reference element as hidden there.
- Updated dependencies [0c6d97d]
- Updated dependencies [185dbbc]
- Updated dependencies [0b6c478]
- Updated dependencies [9652f57]
- Updated dependencies [f52e4cd]
- Updated dependencies [b66b7b7]
- Updated dependencies [dbb8f0f]
- Updated dependencies [ad52f4b]
    - @khanacademy/wonder-blocks-tokens@18.3.0
    - @khanacademy/wonder-blocks-core@13.0.0

## 0.2.3

### Patch Changes

- Updated dependencies [d4df210]
    - @khanacademy/wonder-blocks-tokens@18.2.1

## 0.2.2

### Patch Changes

- Updated dependencies [6f254fe]
    - @khanacademy/wonder-blocks-tokens@18.2.0

## 0.2.1

### Patch Changes

- Updated dependencies [cbdc909]
    - @khanacademy/wonder-blocks-tokens@18.1.0

## 0.2.0

### Minor Changes

- 248e2f5: Add an opt-in `constrainSize` prop (disabled by default) that constrains the floating element to the space available within the boundary, so it isn't cut off on small screens or at high zoom levels. The content is responsible for scrolling when it doesn't fit (e.g. with `ScrollableView` from `@khanacademy/wonder-blocks-layout`).

### Patch Changes

- 7d414bb: Don't hide the floating element (via the `hide` middleware) while a text field inside of it has focus. This fixes the virtual keyboard closing right after focusing a text field inside a popover on mobile devices.

## 0.1.0

### Minor Changes

- 4aef2da: Adds styles prop to customize the look and feel of the floating element
- 4aef2da: Adds wonder-blocks-floating package
- 4aef2da: Add new props to the `Floating` component to support more consumers (e.g. `Popover`):

    - `returnFocus`: whether/where focus is returned when the floating element closes.
    - `closeOnFocusOut`: whether the floating element closes when focus moves outside of it.
    - `onPlacementChange`: called with the resolved placement (after middleware such as `flip` runs).
    - `shiftPadding`: padding used by the `shift` middleware to keep the element in view.
    - `rootBoundary`: the boundary (`"viewport"` or `"document"`) used by the `flip` and `shift` middleware.

    Additionally, export the `FloatingReferenceAttributeName` constant so consumers that render another component's trigger (e.g. `Popover`) can pass the attribute along to it.

    The floating element no longer sets a `max-inline-size` (previously `472px`, carried over from `Tooltip`). It now sizes to its content, so consumers that need a width cap should set one on their own content (or via the `styles.floating` prop).

- 4aef2da: `Floating` resolves its reference (anchor) element through either of two channels, without rendering a wrapper element around the trigger:

    - **Ref:** `Floating` injects a ref into triggers that can receive one (host elements and `React.forwardRef` components). Plain function components never get one, so they don't log React's "Function components cannot be given refs" error. A trigger's own `ref` is merged rather than replaced.
    - **DOM attribute:** `Floating` also injects the `FloatingReferenceAttributeName` attribute (unique to each instance) along with the interaction props, and looks the element up in the DOM when the ref didn't resolve one.

    A trigger therefore only has to attach the ref it is given or spread the props it is given onto its element, and most triggers do both. Its type doesn't matter (host element, `React.forwardRef` component, class component or plain function component). A trigger that renders several elements picks the one to anchor to by attaching the ref (or spreading the props) onto it, and since each instance uses its own attribute value, several open (or nested) floating elements stay independent. In development, `Floating` warns when it can't find the trigger's element.

    The ref helpers `canAcceptRef` and `getElementRef` are exported, along with a re-export of floating-ui's `useMergeRefs`, for components that render a trigger on a consumer's behalf (e.g. `PopoverAnchor`) and need to pass the ref along the same way without depending on `@floating-ui/react` themselves.

- 4aef2da: Adds focus management support
- 4aef2da: Adds right-to-left support to Floating component.
- 4aef2da: Adds Floating component with basic props (including middlewares)
- 4aef2da: Adds `portal` prop to Floating component. Includes `maybeGetPortalMountedModalHostElement` util to portal floating elements inside modals.
