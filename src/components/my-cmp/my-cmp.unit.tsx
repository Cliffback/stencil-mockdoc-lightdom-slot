import { h, render } from '@stencil/vitest';
import { expect, it } from 'vitest';
import './my-cmp';
it('renders own content and slotted light DOM', async () => {
  const { root } = await render(<my-cmp>slotted</my-cmp>);
  console.log('outerHTML:', root.outerHTML);
  expect(root.textContent).toContain('inner');
  expect(root.textContent).toContain('slotted');
});
