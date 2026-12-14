import { h, render } from '@stencil/vitest';
import { expect, it } from 'vitest';
import './my-cmp';
it('renders own content and slotted light DOM', async () => {
  const { root } = await render(<my-cmp>slotted</my-cmp>);
  console.log('outerHTML:', root.outerHTML);
  // Assert on the serialized DOM, not textContent: with light DOM patches,
  // host.textContent intentionally returns only slotted text.
  expect(root.outerHTML).toMatch(/<div>\s*inner\s*slotted\s*<\/div>/);
});
