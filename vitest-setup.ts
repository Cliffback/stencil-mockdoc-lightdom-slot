import { BUILD } from '@stencil/core/app-data';
if (process.env.FIX) {
  Object.assign(BUILD, process.env.FIX === "min" ? { lightDomPatches: false } : { lightDomPatches: false, slotChildNodes: false, slotCloneNode: false, slotDomMutations: false, slotTextContent: false });
}
