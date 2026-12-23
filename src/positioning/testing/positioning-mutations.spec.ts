import { TestBed } from '@angular/core/testing';
import { setTheme } from 'ngx-bootstrap/utils';

import { PositioningService } from '../positioning.service';

/**
 * https://github.com/valor-software/ngx-bootstrap/issues/6782
 * An open popup is positioned again on every animation frame. An application that observes the body
 * with a MutationObserver must not be called back for a popup that did not move.
 */
describe('PositioningService: DOM writes of an open popup', () => {
  let host: HTMLElement;
  let popup: HTMLElement;
  let observer: MutationObserver;
  let service: PositioningService;

  /** what the component loader does on every animation frame while the popup is open */
  function nextFrame(): string[] {
    service.calcPosition();

    return observer.takeRecords().map(record => `${record.type}:${record.attributeName}`);
  }

  function open(popupClass: string, attachment: string, adaptivePosition: boolean): void {
    popup.className = popupClass;
    service.setOptions({
      modifiers: { flip: { enabled: adaptivePosition }, preventOverflow: { enabled: adaptivePosition } }
    });
    service.position({ element: popup, target: host, attachment });

    // first frames: the popup gets its coordinates and its placement class
    nextFrame();
    nextFrame();
    nextFrame();
  }

  function moveHost(left: number, top: number): void {
    host.getBoundingClientRect = () => ({ left, top, right: left + 100, bottom: top + 20, width: 100, height: 20 }) as DOMRect;
  }

  beforeEach(() => {
    setTheme('bs5');
    // jsdom computes no border and margin widths: without them every coordinate is NaN
    document.documentElement.style.cssText = 'border: 0px solid; margin: 0px';
    document.body.style.cssText = 'border: 0px solid; margin: 0px';
    service = TestBed.inject(PositioningService);
    host = document.body.appendChild(document.createElement('input'));
    popup = document.body.appendChild(document.createElement('div'));
    observer = new MutationObserver(() => undefined);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true });
  });

  afterEach(() => {
    observer.disconnect();
    host.remove();
    popup.remove();
  });

  it('does not mutate a datepicker container that did not move', () => {
    open('bottom', 'bottom', false);

    expect(nextFrame()).toEqual([]);
  });

  it('does not mutate a datepicker container with adaptivePosition that did not move', () => {
    open('bottom', 'bottom', true);

    expect(nextFrame()).toEqual([]);
  });

  it('does not mutate a popover with auto placement that did not move', () => {
    open('popover bs-popover-auto auto', 'auto', true);

    expect(nextFrame()).toEqual([]);
  });

  it('moves the popup when its host has moved', () => {
    moveHost(10, 10);
    open('bottom', 'bottom', false);
    const coordinates = () => (popup.style.transform.match(/-?\d+(?=px)/g) || []).map(Number);
    const [left, top] = coordinates();

    moveHost(200, 300);
    nextFrame();

    expect(coordinates()).toEqual([left + 190, top + 290, 0]);

    // the frame after a move positions once more, from the styles the move has written; then it is quiet again
    nextFrame();
    expect(nextFrame()).toEqual([]);
  });

  it.each([
    ['popover', 'top', 'offsetWidth', 'left'],
    ['tooltip', 'right', 'offsetHeight', 'top']
  ] as const)('recenters the %s arrow when only its size changes', (type, placement, dimension, side) => {
    const arrow = popup.appendChild(document.createElement('div'));
    arrow.className = 'arrow';
    let size = 16;
    Object.defineProperty(popup, dimension, { value: 100 });
    Object.defineProperty(arrow, dimension, { get: () => size });
    moveHost(100, 100);
    open(type, placement, false);
    expect(arrow.style[side]).toBe('42px');

    size = 40;
    nextFrame();

    expect(arrow.style[side]).toBe('30px');
    expect(nextFrame()).toEqual([]);
  });

  it('updates the Bootstrap 5 placement and margin when the popup changes sides', () => {
    open('popover bs-popover-top top', 'top', false);

    service.position({ element: popup, target: host, attachment: 'bottom' });
    nextFrame();

    expect(Array.from(popup.classList).sort()).toEqual(['bottom', 'bs-popover-bottom', 'mt-2', 'popover']);
  });

  it('positions again a popup whose class was rendered again without its placement', () => {
    open('popover bs-popover-auto auto', 'auto', false);
    const placed = popup.className;

    popup.className = 'popover bs-popover-auto auto';
    nextFrame();

    expect(popup.className.split(/\s+/).sort()).toEqual(placed.split(/\s+/).sort());
  });
});
