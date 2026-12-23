import { setTheme } from 'ngx-bootstrap/utils';

import { positionElements } from '../ng-positioning';

describe('positionElements', () => {
  let host: HTMLElement;
  let target: HTMLElement;

  beforeEach(() => {
    setTheme('bs5');
    host = document.createElement('button');
    target = document.createElement('div');
    document.body.appendChild(host);
    document.body.appendChild(target);
  });

  afterEach(() => {
    host.remove();
    target.remove();
  });

  // the placement asked for tells which margin is the one of the popover: without it the first margin found is taken for it
  it('should leave a margin of the user alone on a bootstrap 5 popover that is not flipped', () => {
    const className = 'popover in popover-bottom bs-popover-bottom bottom ms-2 mt-2 show';
    target.className = className;

    positionElements(host, target, 'bottom');

    expect(target.className).toBe(className);
  });
});
