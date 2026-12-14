import { Config } from '@stencil/core';
export const config: Config = {
  namespace: 'repro',
  outputTargets: [{ type: 'dist' }],
  ...(process.env.FIX ? { compat: { lightDomPatches: false } } : {}),
};
