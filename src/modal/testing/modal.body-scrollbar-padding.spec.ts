import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BsModalService, ModalDirective } from '../index';

const SCROLLBAR_WIDTH = 15;

/**
 * jsdom has no layout, so give the viewport a vertical scrollbar the way a browser reports it:
 * it takes SCROLLBAR_WIDTH from the root element's and body's client width, and it goes away
 * while the body has `overflow-y: hidden`.
 * No stylesheet is loaded, which matches Bootstrap 5: it ships no `.modal-scrollbar-measure` rule.
 */
function simulateViewportScrollbar(): () => void {
  const widthLeftByScrollbar = () =>
    window.innerWidth - (document.body.style.overflowY === 'hidden' ? 0 : SCROLLBAR_WIDTH);

  Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, get: widthLeftByScrollbar });
  Object.defineProperty(document.body, 'clientWidth', { configurable: true, get: widthLeftByScrollbar });

  return () => {
    delete (document.documentElement as unknown as Record<string, unknown>)['clientWidth'];
    delete (document.body as unknown as Record<string, unknown>)['clientWidth'];
  };
}

@Component({
  template: '<div>Test Component</div>',
  changeDetection: ChangeDetectionStrategy.Eager
})
class TestModalComponent {}

@Component({
  template: '<div bsModal #modal="bs-modal" class="modal" [config]="{ animated: false }"></div>',
  imports: [ModalDirective],
  changeDetection: ChangeDetectionStrategy.Eager
})
class TestHostComponent {
  readonly modal = viewChild.required<ModalDirective>('modal');
}

// #6737: with Bootstrap 5 the body kept `padding-right: 0px`, so the page jumped when the scrollbar went away
describe('modal: body padding that replaces the hidden scrollbar', () => {
  let removeScrollbar: () => void;

  beforeEach(() => {
    jest.useFakeTimers();
    removeScrollbar = simulateViewportScrollbar();
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), BsModalService]
    });
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    removeScrollbar();
    document.querySelectorAll('modal-container, bs-modal-backdrop').forEach(el => el.remove());
    document.body.removeAttribute('style');
    document.body.classList.remove('modal-open');
  });

  describe('BsModalService', () => {
    it('pads the body by the scrollbar width while a modal is open', () => {
      TestBed.inject(BsModalService).show(TestModalComponent, { animated: false });

      expect(document.body.style.overflowY).toBe('hidden');
      expect(document.body.style.paddingRight).toBe(`${SCROLLBAR_WIDTH}px`);
    });

    it('adds the scrollbar width to padding the body already has', () => {
      document.body.style.paddingRight = '10px';

      TestBed.inject(BsModalService).show(TestModalComponent, { animated: false });

      expect(document.body.style.paddingRight).toBe(`${10 + SCROLLBAR_WIDTH}px`);
    });

    it('keeps the same padding when a nested modal opens', () => {
      const service = TestBed.inject(BsModalService);
      service.show(TestModalComponent, { animated: false });

      service.show(TestModalComponent, { animated: false });

      expect(document.body.style.paddingRight).toBe(`${SCROLLBAR_WIDTH}px`);
    });

    it('restores the body padding after the modal is hidden', () => {
      const modalRef = TestBed.inject(BsModalService).show(TestModalComponent, { animated: false });

      modalRef.hide();
      jest.runAllTimers();

      expect(document.body.style.overflowY).toBe('');
      expect(document.body.style.paddingRight).toBe('0px');
    });

    it('leaves the body padding alone when the page has no scrollbar', () => {
      removeScrollbar();
      Object.defineProperty(document.documentElement, 'clientWidth', { configurable: true, get: () => window.innerWidth });
      Object.defineProperty(document.body, 'clientWidth', { configurable: true, get: () => window.innerWidth });

      TestBed.inject(BsModalService).show(TestModalComponent, { animated: false });

      expect(document.body.style.paddingRight).toBe('');
    });
  });

  describe('ModalDirective', () => {
    it('pads the body by the scrollbar width while the modal is open and restores it after', () => {
      const fixture = TestBed.createComponent(TestHostComponent);
      fixture.detectChanges();
      const modal = fixture.componentInstance.modal();

      modal.show();
      jest.runAllTimers();

      expect(document.body.style.overflowY).toBe('hidden');
      expect(document.body.style.paddingRight).toBe(`${SCROLLBAR_WIDTH}px`);

      modal.hide();
      jest.runAllTimers();

      expect(document.body.style.overflowY).toBe('');
      expect(document.body.style.paddingRight).toBe('0px');
    });
  });
});
