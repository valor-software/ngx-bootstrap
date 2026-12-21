/**
 * Update class for the given popper
 */
import { Renderer2 } from '@angular/core';
import { AvailableBSPositions, Data, PlacementForBs5 } from '../models';
import { checkMargins } from './checkMargin';
import { getBsVer } from 'ngx-bootstrap/utils';

const marginClasses = ['ms-2', 'me-2', 'mb-2', 'mt-2'];

/** attribute a popover container keeps the classes of its containerClass in, see PopoverContainerComponent */
const userClassAttribute = 'data-bs-container-class';

/** margin class set here on a popover, to replace that one and leave margins given with containerClass alone */
const appliedMargins = new WeakMap<HTMLElement, string>();

function toThemePlacement(placement: string): string {
  return getBsVer().isBs5
    ? PlacementForBs5[placement as keyof typeof PlacementForBs5]
    : placement;
}

/**
 * @param requestedPlacement placement the element was created for, before `auto` is resolved and before a flip
 */
export function updateContainerClass(data: Data, renderer?: Renderer2, requestedPlacement?: string): void {
  const target = data.instance.target;

  let containerClass = target.className;

  const dataPlacement = toThemePlacement(data.placement);
  if (data.placementAuto) {
    containerClass = containerClass.replace(/bs-popover-auto/g, `bs-popover-${dataPlacement}`);
    containerClass = containerClass.replace(/bs-tooltip-auto/g, `bs-tooltip-${dataPlacement}`);
    containerClass = containerClass.replace(/\sauto/g, ` ${dataPlacement}`);

    if (containerClass.indexOf('popover') !== -1 && containerClass.indexOf('popover-auto') === -1) {
      containerClass += ' popover-auto';
    }

    if (containerClass.indexOf('tooltip') !== -1 && containerClass.indexOf('tooltip-auto') === -1) {
      containerClass += ' tooltip-auto';
    }
  }
  containerClass = containerClass.replace(/left|right|top|bottom|end|start/g, `${dataPlacement.split(' ')[0]}`);
  // Removing the margin class above leaves its separator behind and the margin is appended again,
  // so without this the class grew by one space on every pass and never settled.
  containerClass = containerClass.replace(/\s+/g, ' ').trim();

  // the margin keeps a popover off its host, so it belongs to the side the popover ended up on:
  // after a flip, and once `auto` is resolved, that is not the side the container was created with
  const classNames = containerClass.split(/\s+/).filter(className => className);
  if (classNames.includes('popover')) {
    const margin = checkMargins(dataPlacement as AvailableBSPositions);
    const currentMargin = getCurrentMargin(target, classNames, requestedPlacement);

    if (margin !== currentMargin) {
      // classes are written once each: a margin the user gave as well is the only one there is, and it stays
      const userClasses = (target.getAttribute(userClassAttribute) || '').split(/\s+/);
      const index = classNames.indexOf(currentMargin);
      if (index !== -1 && !userClasses.includes(currentMargin)) {
        classNames.splice(index, 1);
      }

      containerClass = classNames.concat(margin && !userClasses.includes(margin) ? margin : []).join(' ');
    }

    appliedMargins.set(target, margin);
  }

  if (renderer) {
    renderer.setAttribute(target, 'class', containerClass);

    return;
  }

  target.className = containerClass;
}

/** margin class the popover itself has put on the element, as opposed to the ones of the user */
function getCurrentMargin(target: HTMLElement, classNames: string[], requestedPlacement?: string): string {
  const appliedMargin = appliedMargins.get(target);
  // A host binding can replace the class list while the popover stays open.
  if (appliedMargin && classNames.includes(appliedMargin)) {
    return appliedMargin;
  }

  // the container renders the margin of the placement it was created for
  if (requestedPlacement !== undefined) {
    const originalMargin = checkMargins(toThemePlacement(requestedPlacement) as AvailableBSPositions);

    return classNames.includes(originalMargin) ? originalMargin : '';
  }

  // called without it: other themes than bootstrap 5 set no margin, any found there is of the user
  return getBsVer().isBs5 && marginClasses.find(className => classNames.includes(className)) || '';
}
