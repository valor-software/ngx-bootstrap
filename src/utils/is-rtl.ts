/** Returns true if the content of the element is laid out from right to left */
export function isRtl(element?: Element | null): boolean {
  return !!element && getComputedStyle(element).direction === 'rtl';
}
