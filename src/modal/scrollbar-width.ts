import { document, window } from 'ngx-bootstrap/utils';

/**
 * Width the viewport's vertical scrollbar takes from the page: 0 when there is none
 * or when it overlays the content.
 * Read from the viewport itself, as Bootstrap 5 does, and not from a
 * `.modal-scrollbar-measure` probe: Bootstrap 5 no longer ships that rule,
 * so the probe always measured 0 there.
 */
export function getViewportScrollbarWidth(): number {
  return Math.abs(window.innerWidth - document.documentElement.clientWidth);
}
