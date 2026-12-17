/**
 * Update class for the given popper
 */
import { Renderer2 } from '@angular/core';
import { AvailableBSPositions, Data, PlacementForBs5 } from '../models';
import { checkMargins } from './checkMargin';
import { getBsVer } from 'ngx-bootstrap/utils';

/**
 * A class named after the side the container sits on: the side alone or behind the popover / tooltip prefix.
 * It is matched against a whole class, a class of the user which only contains a side is not one of them
 */
const SIDE_CLASS = /^((?:bs-)?(?:popover|tooltip)-)?(?:left|right|top|bottom|end|start)$/;
const UNRESOLVED_AUTO_CLASSES = ['bs-popover-auto', 'bs-tooltip-auto', 'auto'];
const MARGIN_CLASSES = ['ms-2', 'me-2', 'mb-2', 'mt-2'];

export function updateContainerClass(data: Data, renderer?: Renderer2): void {
  const target = data.instance.target;

  const dataPlacement = getBsVer().isBs5
    ? PlacementForBs5[data.placement as keyof typeof PlacementForBs5]
    : data.placement;
  const side = dataPlacement.split(' ')[0];

  let classes = target.className.split(/\s+/).filter(Boolean);

  if (data.placementAuto) {
    classes = resolveAutoClasses(classes, dataPlacement as AvailableBSPositions);
  }

  const containerClass = classes.map((cls) => cls.replace(SIDE_CLASS, `$1${side}`)).join(' ');

  if (renderer) {
    renderer.setAttribute(target, 'class', containerClass);

    return;
  }

  target.className = containerClass;
}

function resolveAutoClasses(classes: string[], placement: AvailableBSPositions): string[] {
  const side = placement.split(' ')[0];
  const resolved = classes
    .filter((cls) => !MARGIN_CLASSES.includes(cls))
    .map((cls) => (UNRESOLVED_AUTO_CLASSES.includes(cls) ? cls.replace(/auto$/, side) : cls));

  if (resolved.includes('popover')) {
    resolved.push(checkMargins(placement), 'popover-auto');
  }

  if (resolved.includes('tooltip')) {
    resolved.push('tooltip-auto');
  }

  return [...new Set(resolved)].filter(Boolean);
}
