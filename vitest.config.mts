import { defineVitestConfig } from '@stencil/vitest/config';
import { stencilVitestPlugin } from '@stencil/vitest/plugin';
export default defineVitestConfig({
  stencilConfig: './stencil.config.ts',
  plugins: [stencilVitestPlugin()],
  test: {
    include: ['src/**/*.unit.tsx'],
    environment: 'stencil',
    setupFiles: ['./vitest-setup.ts'],
    environmentOptions: { stencil: { domEnvironment: 'mock-doc' } },
  },
});
