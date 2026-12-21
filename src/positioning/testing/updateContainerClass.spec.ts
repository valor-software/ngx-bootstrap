import { Renderer2 } from '@angular/core';
import { setTheme } from 'ngx-bootstrap/utils';

import { Data } from '../models';
import { updateContainerClass } from '../utils/updateContainerClass';

function createTarget(className: string): HTMLElement {
  const target = document.createElement('div');
  target.className = className;

  return target;
}

/** positions the target as the positioning service does: `requested` is the placement of the directive */
function position(target: HTMLElement, requested: string, resolved: string): string[] {
  const data = { instance: { target }, placement: resolved, placementAuto: requested === 'auto' } as unknown as Data;

  updateContainerClass(data, undefined, requested);

  return target.className.split(' ');
}

describe('updateContainerClass', () => {
  describe('margin of a bootstrap 5 popover', () => {
    beforeEach(() => setTheme('bs5'));

    it('follows the popover to the top when a bottom one is flipped', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');

      const classes = position(target, 'bottom', 'top');

      expect(classes).toContain('mb-2');
      expect(classes).not.toContain('mt-2');
      expect(classes).toContain('bs-popover-top');
    });

    it('follows the popover to the bottom when a top one is flipped', () => {
      const target = createTarget('popover in popover-top bs-popover-top top mb-2 show');

      const classes = position(target, 'top', 'bottom');

      expect(classes).toContain('mt-2');
      expect(classes).not.toContain('mb-2');
    });

    it('follows the popover to the other side when a horizontal one is flipped', () => {
      const toLeft = position(createTarget('popover in popover-end bs-popover-end end ms-2 show'), 'right', 'left');
      const toRight = position(createTarget('popover in popover-start bs-popover-start start me-2 show'), 'left', 'right');

      expect(toLeft).toContain('me-2');
      expect(toLeft).not.toContain('ms-2');
      expect(toRight).toContain('ms-2');
      expect(toRight).not.toContain('me-2');
    });

    it('follows the popover to another axis', () => {
      const classes = position(createTarget('popover in popover-start bs-popover-start start me-2 show'), 'left', 'top');

      expect(classes).toContain('mb-2');
      expect(classes).not.toContain('me-2');
    });

    it('replaces the original margin after a flipped popover is rendered again', () => {
      const original = 'popover bs-popover-bottom bottom mt-2 me-2';
      const target = createTarget(original);
      target.setAttribute('data-bs-container-class', 'me-2');
      position(target, 'bottom', 'top');

      target.className = original;
      const classes = position(target, 'bottom', 'top');

      expect(classes).toContain('mb-2');
      expect(classes).not.toContain('mt-2');
      expect(classes).toContain('me-2');
    });

    it('follows the popover there and back again', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');

      position(target, 'bottom', 'top');
      const classes = position(target, 'bottom', 'bottom');

      expect(classes).toEqual(['popover', 'in', 'popover-bottom', 'bs-popover-bottom', 'bottom', 'show', 'mt-2']);
    });

    it('leaves the class list as it is when the popover is not flipped', () => {
      const className = 'popover in popover-bottom bs-popover-bottom bottom mt-2 show';
      const target = createTarget(className);

      position(target, 'bottom start', 'bottom start');

      expect(target.className).toBe(className);
    });

    it('is set once however many times the popover is positioned', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');

      position(target, 'bottom', 'top');
      const positionedOnce = target.className;
      position(target, 'bottom', 'top');

      expect(target.className).toBe(positionedOnce);
    });

    it('is added for the side auto is resolved to', () => {
      // a container created for auto renders as a top one without a margin
      const target = createTarget('popover in popover-top bs-popover-top top show');

      const classes = position(target, 'auto', 'bottom');

      expect(classes).toContain('mt-2');
      expect(classes).toContain('popover-auto');
      expect(classes.filter(className => /^m[stbe]-2$/.test(className))).toEqual(['mt-2']);
    });

    // Angular writes the classes of the container sorted, the margin of the popover is not the last one
    it('leaves margins the user gave with containerClass alone', () => {
      const target = createTarget('bs-popover-top extra in mb-2 me-2 mt-2 popover popover-top show top');

      const notFlipped = position(target, 'top', 'top');
      expect(notFlipped).toEqual(expect.arrayContaining(['mb-2', 'me-2', 'mt-2', 'extra']));

      const flipped = position(target, 'top', 'bottom');
      expect(flipped).toEqual(expect.arrayContaining(['me-2', 'mt-2', 'extra']));
      expect(flipped).not.toContain('mb-2');
      expect(flipped.filter(className => className === 'mt-2')).toHaveLength(2);
    });

    // a class given twice is written once, the margin on the element is then of the user as much as of the popover
    it('leaves a margin of the user alone when it is the same as the one of the popover', () => {
      const target = createTarget('bs-popover-top extra in mb-2 popover popover-top show top');
      target.setAttribute('data-bs-container-class', 'extra mb-2');

      const flipped = position(target, 'top', 'bottom');
      expect(flipped).toEqual(expect.arrayContaining(['mb-2', 'mt-2', 'extra']));

      const flippedBack = position(target, 'top', 'top');
      expect(flippedBack).toContain('mb-2');
      expect(flippedBack).not.toContain('mt-2');
    });

    it('is not written twice when the user gave the margin of the side the popover is flipped to', () => {
      const target = createTarget('bs-popover-top in mb-2 mt-2 popover popover-top show top');
      target.setAttribute('data-bs-container-class', 'mt-2');

      const flipped = position(target, 'top', 'bottom');
      expect(flipped.filter(className => /^m[stbe]-2$/.test(className))).toEqual(['mt-2']);

      const flippedBack = position(target, 'top', 'top');
      expect(flippedBack.filter(className => /^m[stbe]-2$/.test(className)).sort()).toEqual(['mb-2', 'mt-2']);
    });

    it('is not added to a tooltip', () => {
      const target = createTarget('tooltip in tooltip-bottom bs-tooltip-bottom bottom show');

      expect(position(target, 'bottom', 'top')).toEqual(['tooltip', 'in', 'tooltip-top', 'bs-tooltip-top', 'top', 'show']);
    });

    it('is not added to a tooltip whose custom class only mentions a popover', () => {
      const className = 'tooltip in tooltip-bottom bs-tooltip-bottom bottom my-popover-skin show';
      const target = createTarget(className);

      position(target, 'bottom', 'bottom');

      expect(target.className).toBe(className);
    });

    it('is set through the renderer when one is given', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');
      const renderer = { setAttribute: jest.fn() };

      updateContainerClass(
        { instance: { target }, placement: 'top', placementAuto: false } as unknown as Data,
        renderer as unknown as Renderer2,
        'bottom'
      );

      expect(renderer.setAttribute).toHaveBeenCalledWith(target, 'class', 'popover in popover-top bs-popover-top top show mb-2');
    });

    it('is found on the element when the requested placement is not given', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');

      updateContainerClass({ instance: { target }, placement: 'top', placementAuto: false } as unknown as Data);

      expect(target.className.split(' ')).toContain('mb-2');
      expect(target.className.split(' ')).not.toContain('mt-2');
    });
  });

  describe('margin of a bootstrap 4 popover', () => {
    beforeEach(() => setTheme('bs4'));
    afterEach(() => setTheme('bs5'));

    it('is not added, and a class of the user is left alone', () => {
      const target = createTarget('popover in popover-bottom bs-popover-bottom bottom mt-2 show');

      const classes = position(target, 'bottom', 'top');

      expect(classes).toContain('mt-2');
      expect(classes).not.toContain('mb-2');
    });

    it('is not added when auto is resolved, and a class of the user is left alone', () => {
      const target = createTarget('popover in popover-top bs-popover-top top mt-2 show');

      const classes = position(target, 'auto', 'bottom');

      expect(classes).toContain('mt-2');
      expect(classes.filter(className => /^m[stbe]-2$/.test(className))).toEqual(['mt-2']);
    });
  });
});
