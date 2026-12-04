import { getBoundaries } from '../utils/getBoundaries';

const VIEWPORT = { width: 1280, height: 900 };
const NARROW_SCROLLER = { left: 0, top: 0, right: 180, bottom: 160, width: 180, height: 160 };

describe('getBoundaries with the scrollParent boundary', () => {
  let scroller: HTMLElement;
  let host: HTMLElement;
  let target: HTMLElement;

  beforeEach(() => {
    scroller = document.createElement('div');
    scroller.style.overflow = 'auto';
    host = document.createElement('input');
    target = document.createElement('div');
    scroller.appendChild(host);
    document.body.appendChild(scroller);

    // jsdom computes no border and margin widths unless they are set, and the offsets are derived from them
    document.documentElement.style.borderWidth = '0px';
    document.documentElement.style.margin = '0px';

    jest.spyOn(scroller, 'getBoundingClientRect').mockReturnValue(NARROW_SCROLLER as DOMRect);
    // a scroller without scrollbars and borders: its outer and inner sizes are equal
    Object.defineProperties(scroller, {
      offsetWidth: { value: NARROW_SCROLLER.width },
      clientWidth: { value: NARROW_SCROLLER.width },
      offsetHeight: { value: NARROW_SCROLLER.height },
      clientHeight: { value: NARROW_SCROLLER.height }
    });
    jest.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(VIEWPORT.width);
    jest.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(VIEWPORT.height);
  });

  afterEach(() => {
    scroller.remove();
    target.remove();
    document.documentElement.removeAttribute('style');
    jest.restoreAllMocks();
  });

  it('is not limited by the scroll parent of the host when the target is attached to body', () => {
    document.body.appendChild(target);

    const boundaries = getBoundaries(target, host, 0, 'scrollParent');

    expect(boundaries).toEqual(expect.objectContaining({
      left: 0,
      top: 0,
      right: VIEWPORT.width,
      bottom: VIEWPORT.height
    }));
  });

  it('is limited by the scroll parent when the target is attached inside it', () => {
    scroller.appendChild(target);

    const boundaries = getBoundaries(target, host, 0, 'scrollParent');

    expect(boundaries).toEqual(expect.objectContaining({
      left: NARROW_SCROLLER.left,
      top: NARROW_SCROLLER.top,
      right: NARROW_SCROLLER.right,
      bottom: NARROW_SCROLLER.bottom
    }));
  });
});
