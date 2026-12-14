import { Component, h } from '@stencil/core';
@Component({ tag: 'my-cmp' })
export class MyCmp {
  render() {
    return <div>inner<slot /></div>;
  }
}
