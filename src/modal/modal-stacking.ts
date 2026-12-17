import { document, window } from 'ngx-bootstrap/utils';

/**
 * The lowest z-index that is painted above every modal on screen:
 * a nested modal puts its backdrop there and itself one step higher.
 * Undefined when no modal is on screen or the page does not give modals a z-index.
 */
export function zIndexAboveOpenModals(): number | undefined {
  const zIndexes = Array.from(document.querySelectorAll('.modal'))
    .map(modal => window.getComputedStyle(modal))
    .filter(style => style.display !== 'none')
    .map(style => parseInt(style.zIndex, 10))
    .filter(zIndex => !isNaN(zIndex));

  return zIndexes.length ? Math.max(...zIndexes) + 1 : undefined;
}
