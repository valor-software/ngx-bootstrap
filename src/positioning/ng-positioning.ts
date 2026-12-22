/**
 * @copyright Valor Software
 * @copyright Federico Zivolo and contributors
 */
import { Renderer2 } from '@angular/core';
import { Data, Offsets, Options, MapPlacementInToRL } from './models';

import { arrow, flip, initData, preventOverflow, shift } from './modifiers';

import { getOffsets, getParentNode, getReferenceOffsets, getScrollParent, setStyles, updateContainerClass } from './utils';


export class Positioning {
  position(hostElement: HTMLElement, targetElement: HTMLElement/*, round = true*/): Offsets | undefined {
    return this.offset(hostElement, targetElement/*, false*/);
  }

  offset(hostElement: HTMLElement, targetElement: HTMLElement/*, round = true*/): Offsets | undefined {
    return getReferenceOffsets(targetElement, hostElement);
  }

  positionElements(
    hostElement: HTMLElement | null,
    targetElement: HTMLElement | null,
    position: string,
    appendToBody?: boolean,
    options?: Options
  ): Data | undefined {
    const chainOfModifiers = [flip, shift, preventOverflow, arrow];
    const _position = MapPlacementInToRL[position as keyof typeof MapPlacementInToRL];
    const data = initData(targetElement, hostElement, _position, options);
    if (!data) {
      return;
    }

    return chainOfModifiers.reduce(
      (modifiedData, modifier) => modifier(modifiedData),
      data
    );
  }
}

const positionService = new Positioning();

/** What the previous pass saw, per positioned element. */
const lastPassInputs = new WeakMap<HTMLElement, string>();

function rectOf(element?: Element | null): string {
  const rect = element?.getBoundingClientRect();

  return rect ? `${rect.left},${rect.top},${rect.width},${rect.height}` : '';
}

/**
 * Everything a positioning pass depends on, read without writing to the DOM: the placement and
 * options, where the host, the offset parent and both scroll parents are, how large the
 * positioned element, its arrow, the viewport and the document are, and the class and inline
 * styles the previous pass left on the positioned element.
 */
function passInputs(host: HTMLElement, target: HTMLElement, placement: string, options?: Options): string {
  const doc = target.ownerDocument;
  const html = doc.documentElement;
  const view = doc.defaultView;
  const arrowElement = target.querySelector<HTMLElement>('.arrow');

  return [
    placement,
    JSON.stringify(options),
    rectOf(host),
    rectOf(target.offsetParent),
    rectOf(getScrollParent(getParentNode(host))),
    rectOf(getScrollParent(getParentNode(target))),
    target.offsetWidth,
    target.offsetHeight,
    target.className,
    target.style.cssText,
    arrowElement?.offsetWidth,
    arrowElement?.offsetHeight,
    view?.innerWidth,
    view?.innerHeight,
    view?.pageXOffset,
    view?.pageYOffset,
    html.clientWidth,
    html.clientHeight,
    html.scrollWidth,
    html.scrollHeight,
    doc.body?.scrollWidth,
    doc.body?.scrollHeight
  ].join('|');
}

export function positionElements(
  hostElement: HTMLElement | null,
  targetElement: HTMLElement | null,
  placement: string,
  appendToBody?: boolean,
  options?: Options,
  renderer?: Renderer2
): void {
  // An open popup is repositioned on every animation frame. A pass that would see what the
  // previous one saw is skipped, because it would write the same position and class again and
  // preventOverflow would clear and restore the position on the way: DOM mutations on every
  // frame, which a MutationObserver on the page receives for as long as the popup is open.
  const inputs = hostElement && targetElement
    ? passInputs(hostElement, targetElement, placement, options)
    : undefined;
  if (targetElement && inputs !== undefined) {
    if (lastPassInputs.get(targetElement) === inputs) {
      return;
    }
    lastPassInputs.set(targetElement, inputs);
  }

  const data = positionService.positionElements(
    hostElement,
    targetElement,
    placement,
    appendToBody,
    options
  );

  if (!data) {
    return;
  }

  const offsets = getOffsets(data);

  setStyles(targetElement, {
    'will-change': 'transform',
    top: '0px',
    left: '0px',
    transform: `translate3d(${offsets.left}px, ${offsets.top}px, 0px)`
  }, renderer);

  if (data.instance.arrow) {
    setStyles(data.instance.arrow, data.offsets.arrow, renderer);
  }

  updateContainerClass(data, renderer, placement);
}
