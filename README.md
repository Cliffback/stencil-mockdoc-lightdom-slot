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

`root.textContent` contains `inner` and `slotted`.

## Actual

`outerHTML` is `<my-cmp class="hydrated"></my-cmp>`; both rendered and slotted content are missing.
