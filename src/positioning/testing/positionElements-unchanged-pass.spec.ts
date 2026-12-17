import { positionElements } from '../ng-positioning';
import { Options } from '../models';

// Issue #6782: an open popup is repositioned on every animation frame. A pass that finds
// nothing changed must leave the DOM alone, or a MutationObserver on document.body is
// called on every frame for as long as the popup stays open.
describe('positionElements when nothing changed since the previous pass', () => {
  let host: HTMLElement;
  let target: HTMLElement;

  const adaptive: Options = { modifiers: { flip: { enabled: true }, preventOverflow: { enabled: true } } };
  const fixed: Options = { modifiers: { flip: { enabled: false }, preventOverflow: { enabled: false } } };

  // jsdom does no layout, so the host is given a 40x20 box at the given viewport position
  function placeHost(left: number, top: number): void {
    Object.defineProperty(host, 'offsetWidth', { value: 40, configurable: true });
    Object.defineProperty(host, 'offsetHeight', { value: 20, configurable: true });
    host.getBoundingClientRect = () =>
      ({ left, top, width: 40, height: 20, right: left + 40, bottom: top + 20, x: left, y: top }) as DOMRect;
  }

  function mutationsDuring(action: () => void): MutationRecord[] {
    const observer = new MutationObserver(() => undefined);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
    action();
    const records = observer.takeRecords();
    observer.disconnect();

    return records;
  }

  function settle(options: Options): void {
    positionElements(host, target, 'bottom', false, options);
    positionElements(host, target, 'bottom', false, options);
  }

  beforeEach(() => {
    // jsdom computes no border or margin widths unless they are set, and the offsets become NaN
    document.documentElement.style.cssText = 'border: 0px solid; margin: 0px';
    host = document.createElement('button');
    target = document.createElement('div');
    target.className = 'popover bs-popover-bottom bottom';
    target.innerHTML = '<div class="arrow"></div><div class="popover-body">content</div>';
    document.body.append(host, target);
    placeHost(100, 50);
  });

  afterEach(() => {
    host.remove();
    target.remove();
    document.documentElement.style.cssText = '';
  });

  it.each([
    ['flip and preventOverflow enabled (tooltip, popover, adaptive datepicker)', adaptive],
    ['flip and preventOverflow disabled (datepicker default)', fixed]
  ])('does not mutate the DOM with %s', (_name, options) => {
    settle(options);

    const records = mutationsDuring(() => positionElements(host, target, 'bottom', false, options));

    expect(records.map((record) => `${record.type}:${record.attributeName}`)).toEqual([]);
  });

  it('does not mutate the DOM with an auto placement, whose class is rewritten from the resolved side', () => {
    target.className = 'popover in popover-top bs-popover-top top mb-2';
    // the first pass resolves the side, the second moves the margin class to the end
    positionElements(host, target, 'auto', false, adaptive);
    positionElements(host, target, 'auto', false, adaptive);
    positionElements(host, target, 'auto', false, adaptive);
    const settledClass = target.className;

    const records = mutationsDuring(() => positionElements(host, target, 'auto', false, adaptive));

    expect(records.map((record) => `${record.type}:${record.attributeName}`)).toEqual([]);
    expect(target.className).toBe(settledClass);
    expect(settledClass.split(' ')).toEqual(expect.arrayContaining(['popover', 'in', 'popover-auto']));
  });

  it('still moves the popup when its host moves', () => {
    settle(fixed);
    const before = target.style.transform;

    placeHost(300, 200);
    positionElements(host, target, 'bottom', false, fixed);

    expect(before).toBe('translate3d(120px, 70px, 0px)');
    expect(target.style.transform).toBe('translate3d(320px, 220px, 0px)');
  });

  it('still restores the position when something else cleared it', () => {
    settle(adaptive);
    const positioned = target.style.transform;

    target.style.transform = '';
    positionElements(host, target, 'bottom', false, adaptive);

    expect(target.style.transform).toBe(positioned);
  });

  it('still applies a changed placement', () => {
    settle(fixed);

    positionElements(host, target, 'top', false, fixed);

    expect(target.className).toContain('bs-popover-top');
  });

  it('still applies changed options', () => {
    settle(fixed);
    const scrollParentBoundaries = jest.spyOn(document.documentElement, 'getBoundingClientRect');

    positionElements(host, target, 'bottom', false, adaptive);

    expect(scrollParentBoundaries).toHaveBeenCalled();
    scrollParentBoundaries.mockRestore();
  });
});
