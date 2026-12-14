# stencil-mockdoc-lightdom-slot

Minimal reproduction: a non-shadow Stencil v5 component that renders a `<slot>` renders as an empty host under `@stencil/vitest` with the `mock-doc` DOM environment.

## Versions

- @stencil/core 5.0.0-rc.23 (bundled @stencil/mock-doc 5.0.0-rc.23)
- @stencil/vitest 1.16.1
- vitest 5.0.3

## Component

```tsx
@Component({ tag: 'my-cmp' })
export class MyCmp {
  render() {
    return <div>inner<slot /></div>;
  }
}
```

## Commands

```sh
pnpm install
npx vitest run          # FAIL: <my-cmp class="hydrated"></my-cmp>
FIX=1 npx vitest run    # PASS: vitest-setup.ts clears all light-DOM-patch BUILD flags
FIX=min npx vitest run  # FAIL: lightDomPatches:false alone is not enough
```

## Expected

The host's serialized DOM contains the rendered template with the slotted text, e.g. `<my-cmp class="hydrated"><div>inner slotted</div></my-cmp>` (modulo slot comment nodes / whitespace).

Note: with light DOM patches enabled, `host.textContent` intentionally returns only the slotted text (`slotted`), as in a browser. The test therefore asserts on `outerHTML`, not `textContent`.

## Actual

`outerHTML` is `<my-cmp class="hydrated"></my-cmp>`; both rendered and slotted content are missing.

## Cause

mock-doc's `appendChild` / `insertBefore` / `removeChild` mutate through the public `childNodes` getter. The light DOM patches replace that getter on non-shadow slot hosts with one returning a copy, so the renderer's insertions are lost. Fix: https://github.com/stenciljs/core/issues/7106
