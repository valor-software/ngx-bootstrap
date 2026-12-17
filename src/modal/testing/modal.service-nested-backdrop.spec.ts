import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BsModalService, ModalOptions } from '../index';

// the part of Bootstrap's stylesheet that decides what is painted above what
const BOOTSTRAP_STACKING = '.modal { display: none; z-index: 1055; } .modal-backdrop { z-index: 1050; }';

function zIndex(el: Element): number {
  return parseInt(getComputedStyle(el).zIndex, 10);
}

function backdrops(): Element[] {
  return Array.from(document.querySelectorAll('bs-modal-backdrop'));
}

function modals(): Element[] {
  return Array.from(document.querySelectorAll('modal-container'));
}

@Component({
  template: '<div>Test Component</div>',
  changeDetection: ChangeDetectionStrategy.Eager
})
class TestModalComponent {}

// #6771: a modal opened from another modal did not dim the modal under it
describe('BsModalService: nested modals', () => {
  let modalService: BsModalService;
  let stylesheet: HTMLStyleElement;
  const show = (config?: ModalOptions) => modalService.show(TestModalComponent, { animated: false, ...config });

  beforeEach(() => {
    jest.useFakeTimers();
    stylesheet = document.createElement('style');
    stylesheet.textContent = BOOTSTRAP_STACKING;
    document.head.appendChild(stylesheet);

    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), BsModalService] });
    modalService = TestBed.inject(BsModalService);
  });

  afterEach(() => {
    modalService.hide();
    jest.runAllTimers();
    jest.useRealTimers();
    document.querySelectorAll('modal-container, bs-modal-backdrop').forEach(el => el.remove());
    stylesheet.remove();
    document.body.classList.remove('modal-open');
    document.body.removeAttribute('style');
  });

  it('leaves a single modal where the stylesheet puts it', () => {
    show();

    expect(backdrops().map(zIndex)).toEqual([1050]);
    expect(modals().map(zIndex)).toEqual([1055]);
  });

  it('paints a backdrop above the first modal, and the second modal above that backdrop', () => {
    show();
    show();

    const [firstModal, secondModal] = modals();
    const [, secondBackdrop] = backdrops();

    expect(backdrops().length).toBe(2);
    expect(zIndex(secondBackdrop)).toBeGreaterThan(zIndex(firstModal));
    expect(zIndex(secondModal)).toBeGreaterThan(zIndex(secondBackdrop));
  });

  it('stacks a third level above the second, still below Bootstrap popovers (1070)', () => {
    show();
    show();
    show();

    const [, secondModal, thirdModal] = modals();
    const thirdBackdrop = backdrops()[2];

    expect(zIndex(thirdBackdrop)).toBeGreaterThan(zIndex(secondModal));
    expect(zIndex(thirdModal)).toBeGreaterThan(zIndex(thirdBackdrop));
    expect(zIndex(thirdModal)).toBeLessThan(1070);
  });

  it('shows the backdrop of a nested modal like the first one', () => {
    show();
    show();

    expect(backdrops().map(el => el.classList.contains('show'))).toEqual([true, true]);
  });

  it('gives the first modal its backdrop back when the second one closes', () => {
    show();
    const second = show();

    modalService.hide(second.id);
    jest.runAllTimers();

    expect(backdrops().map(zIndex)).toEqual([1050]);
    expect(modals().map(zIndex)).toEqual([1055]);
    expect(document.body.classList.contains('modal-open')).toBe(true);
  });

  it('leaves the second modal with one backdrop when the first one closes under it', () => {
    const first = show();
    show();

    modalService.hide(first.id);
    jest.runAllTimers();

    expect(modals().length).toBe(1);
    expect(backdrops().map(zIndex)).toEqual([1050]);
  });

  it('keeps the backdrop of the top modal when a modal without a backdrop closes under it', () => {
    show();
    const bare = show({ backdrop: false });
    show();

    modalService.hide(bare.id);
    jest.runAllTimers();

    const [firstModal, thirdModal] = modals();
    const [, thirdBackdrop] = backdrops();

    expect(backdrops().length).toBe(2);
    expect(zIndex(thirdBackdrop)).toBeGreaterThan(zIndex(firstModal));
    expect(zIndex(thirdModal)).toBeGreaterThan(zIndex(thirdBackdrop));
  });

  it('removes every backdrop when all modals are closed at once', () => {
    show();
    show();
    show();

    modalService.hide();
    jest.runAllTimers();

    expect(backdrops()).toEqual([]);
    expect(modals()).toEqual([]);
  });

  it('removes every backdrop when the modals are closed one by one from the top', () => {
    const first = show();
    const second = show();

    modalService.hide(second.id);
    jest.runAllTimers();
    modalService.hide(first.id);
    jest.runAllTimers();

    expect(backdrops()).toEqual([]);
  });

  it('adds no backdrop for a nested modal that has it switched off', () => {
    show();
    show({ backdrop: false });

    expect(backdrops().map(zIndex)).toEqual([1050]);
  });

  it('dims the modal under a nested modal with a static backdrop', () => {
    show();
    show({ backdrop: 'static' });

    expect(zIndex(backdrops()[1])).toBeGreaterThan(zIndex(modals()[0]));
  });

  it('does not add or move anything when the page has no modal stylesheet', () => {
    stylesheet.remove();
    show();
    show();

    expect(backdrops().map(el => el.getAttribute('style'))).toEqual([null]);
    expect(modals().map(el => (el as HTMLElement).style.zIndex)).toEqual(['', '']);
  });
});
