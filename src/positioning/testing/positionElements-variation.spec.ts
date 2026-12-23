import * as getBoundariesModule from '../utils/getBoundaries';
import * as getReferenceOffsetsModule from '../utils/getReferenceOffsets';
import { Positioning } from '../ng-positioning';
import { Data, Offsets, Options } from '../models';

interface Size {
  width: number;
  height: number;
}

function rect({ left, top, width, height }: Size & { left: number; top: number }): Offsets {
  return { width, height, left, right: left + width, top, bottom: top + height };
}

function elementOfSize({ width, height }: Size): HTMLElement {
  const element = document.createElement('div');
  Object.defineProperty(element, 'offsetWidth', { value: width });
  Object.defineProperty(element, 'offsetHeight', { value: height });

  return element;
}

describe('positionElements with a two-word placement (#6680)', () => {
  const viewport = rect({ left: 0, top: 0, width: 375, height: 812 });
  const targetSize = { width: 276, height: 117 };
  const options: Options = {
    modifiers: { flip: { enabled: true }, preventOverflow: { enabled: true } }
  };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  function position(placement: string, host: Offsets, boundaries = viewport): Data {
    jest.spyOn(getBoundariesModule, 'getBoundaries').mockReturnValue(boundaries);
    jest.spyOn(getReferenceOffsetsModule, 'getReferenceOffsets').mockReturnValue(host);

    return new Positioning().positionElements(
      document.createElement('button'),
      elementOfSize(targetSize),
      placement,
      false,
      options
    ) as Data;
  }

  describe('keeps the requested placement when the aligned target fits, although a centered one would not', () => {
    it('bottom left: host near the left edge', () => {
      const host = rect({ left: 25, top: 387, width: 194, height: 38 });
      const data = position('bottom left', host);

      expect(data.placement).toBe('bottom left');
      expect(data.offsets.target.left).toBe(host.left);
      expect(data.offsets.target.top).toBe(host.bottom);
    });

    it('top right: host near the right edge', () => {
      const host = rect({ left: 156, top: 387, width: 194, height: 38 });
      const data = position('top right', host);

      expect(data.placement).toBe('top right');
      expect(data.offsets.target.left).toBe((host.right as number) - targetSize.width);
      expect(data.offsets.target.top).toBe((host.top as number) - targetSize.height);
    });

    it('right top: host near the top edge', () => {
      const desktop = rect({ left: 0, top: 0, width: 1024, height: 768 });
      const host = rect({ left: 300, top: 20, width: 194, height: 38 });
      const data = position('right top', host, desktop);

      expect(data.placement).toBe('right top');
      expect(data.offsets.target.top).toBe(host.top);
      expect(data.offsets.target.left).toBe(host.right);
    });
  });

  describe('still adapts when the requested placement does not fit', () => {
    it('bottom left flips its variation when the host itself starts beyond the left edge', () => {
      const host = rect({ left: -20, top: 387, width: 320, height: 38 });
      const data = position('bottom left', host);

      expect(data.placement).toBe('bottom right');
      expect(data.offsets.target.left).toBe((host.right as number) - targetSize.width);
    });

    it('bottom left flips to top left, keeping the left alignment, when there is no room below', () => {
      const host = rect({ left: 25, top: 760, width: 194, height: 38 });
      const data = position('bottom left', host);

      expect(data.placement).toBe('top left');
      expect(data.offsets.target.left).toBe(host.left);
      expect(data.offsets.target.top).toBe((host.top as number) - targetSize.height);
    });
  });
});
