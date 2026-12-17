import { setTheme } from 'ngx-bootstrap/utils';

import { Data } from '../models';
import { positionElements } from '../ng-positioning';
import { updateContainerClass } from '../utils/updateContainerClass';

function createTarget(className: string): HTMLElement {
  const target = document.createElement('div');
  target.className = className;

  return target;
}

/** updates the classes of the target as positioning does once it has resolved the placement */
function resolve(target: HTMLElement, resolved: string, placementAuto = false): string[] {
  updateContainerClass({ instance: { target }, placement: resolved, placementAuto } as unknown as Data);

  return target.className.split(' ').filter(Boolean);
}

// https://github.com/valor-software/ngx-bootstrap/issues/6726
describe('classes of a positioned container', () => {
  afterEach(() => setTheme('bs5'));

  describe('given by the user', () => {
    beforeEach(() => setTheme('bs5'));

    it('are kept when one of them contains a position word', () => {
      const host = document.createElement('button');
      const target = createTarget('popover in popover-top bs-popover-top top thisIsTheend mb-2 show');
      document.body.append(host, target);

      positionElements(host, target, 'bottom');

      expect(target.className.split(' ')).toContain('thisIsTheend');
      expect(target.className).not.toContain('thisIsThebottom');

      host.remove();
      target.remove();
    });

    it.each(['leftover', 'copyright', 'laptop', 'bottomless', 'trendy', 'restart', 'my-top', 'top-bar'])(
      'keep "%s" when the container is flipped',
      (userClass) => {
        const popover = createTarget(`popover in popover-top bs-popover-top top ${userClass} mb-2 show`);
        const tooltip = createTarget(`show tooltip in tooltip-top bs-tooltip-top top ${userClass}`);

        expect(resolve(popover, 'bottom')).toContain(userClass);
        expect(resolve(tooltip, 'bottom')).toContain(userClass);
      }
    );

    it('are kept when the placement is auto', () => {
      const tooltip = createTarget('show tooltip in tooltip-auto bs-tooltip-auto auto autocomplete-tip items-2');

      const classes = resolve(tooltip, 'bottom', true);

      expect(classes).toContain('autocomplete-tip');
      expect(classes).toContain('items-2');
    });

    it('do not turn a tooltip into a popover', () => {
      const tooltip = createTarget('show tooltip in tooltip-auto bs-tooltip-auto auto my-popover-like');

      const classes = resolve(tooltip, 'bottom', true);

      expect(classes).not.toContain('popover-auto');
      expect(classes).not.toContain('mt-2');
    });
  });

  describe('named after the placement', () => {
    it.each([
      ['bs5', 'left', 'start'],
      ['bs5', 'right', 'end'],
      ['bs5', 'bottom start', 'bottom'],
      ['bs4', 'left', 'left'],
      ['bs4', 'bottom right', 'bottom']
    ] as const)('%s: follow a popover and a tooltip resolved to "%s"', (theme, resolved, side) => {
      setTheme(theme);
      const popover = createTarget('popover in popover-top bs-popover-top top customClass show');
      const tooltip = createTarget('show tooltip in tooltip-top bs-tooltip-top top customClass');

      expect(resolve(popover, resolved)).toEqual(
        ['popover', 'in', `popover-${side}`, `bs-popover-${side}`, side, 'customClass', 'show']
      );
      expect(resolve(tooltip, resolved)).toEqual(
        ['show', 'tooltip', 'in', `tooltip-${side}`, `bs-tooltip-${side}`, side, 'customClass']
      );
    });

    it('follow a datepicker or typeahead container, which has the bare side only', () => {
      setTheme('bs5');

      expect(resolve(createTarget('dropdown open bottom dropdown-menu'), 'top left')).toEqual(
        ['dropdown', 'open', 'top', 'dropdown-menu']
      );
    });

    it('replace auto with the resolved side, move the margin there and mark the popover as auto', () => {
      setTheme('bs5');
      const popover = createTarget('popover in popover-top bs-popover-top top customClass mb-2 show');

      const classes = resolve(popover, 'right', true);

      expect(classes.sort()).toEqual(
        ['popover', 'in', 'popover-end', 'bs-popover-end', 'end', 'customClass', 'show', 'ms-2', 'popover-auto'].sort()
      );
    });

    it('replace auto with the resolved side and keep the tooltip marked as auto', () => {
      setTheme('bs5');
      const tooltip = createTarget('show tooltip in tooltip-auto bs-tooltip-auto auto customClass');

      const classes = resolve(tooltip, 'left', true);

      expect(classes.sort()).toEqual(
        ['show', 'tooltip', 'in', 'tooltip-auto', 'bs-tooltip-start', 'start', 'customClass'].sort()
      );
    });

    it('mark a tooltip as auto once', () => {
      setTheme('bs5');
      const tooltip = createTarget('show tooltip in tooltip-top bs-tooltip-top top');

      resolve(tooltip, 'bottom', true);
      const classes = resolve(tooltip, 'top', true);

      expect(classes).toEqual(['show', 'tooltip', 'in', 'tooltip-top', 'bs-tooltip-top', 'top', 'tooltip-auto']);
    });
  });
});
