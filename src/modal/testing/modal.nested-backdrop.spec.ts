import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDirective } from '../index';

// the part of Bootstrap's stylesheet that decides what is painted above what
const BOOTSTRAP_STACKING = '.modal { display: none; z-index: 1055; } .modal-backdrop { z-index: 1050; }';

function zIndex(el: Element): number {
  return parseInt(getComputedStyle(el).zIndex, 10);
}

function backdrops(): Element[] {
  return Array.from(document.querySelectorAll('bs-modal-backdrop'));
}

@Component({
  template: `
    <div class="modal" id="first" bsModal #first="bs-modal" [config]="{ animated: false }"></div>
    <div class="modal" id="second" bsModal #second="bs-modal" [config]="{ animated: false }"></div>
    <div class="modal" id="third" bsModal #third="bs-modal" [config]="{ animated: false }"></div>
    <div class="modal" id="bare" bsModal #bare="bs-modal" [config]="{ animated: false, backdrop: false }"></div>
  `,
  imports: [ModalDirective],
  changeDetection: ChangeDetectionStrategy.Eager
})
class NestedModalsComponent {
  first = viewChild.required<ModalDirective>('first');
  second = viewChild.required<ModalDirective>('second');
  third = viewChild.required<ModalDirective>('third');
  bare = viewChild.required<ModalDirective>('bare');
}

// #6771: the backdrop of a nested modal was painted under the modal it was opened from
describe('bsModal directive: nested modals', () => {
  let fixture: ComponentFixture<NestedModalsComponent>;
  let stylesheet: HTMLStyleElement;
  const modal = (id: string): Element => fixture.nativeElement.querySelector(`#${id}`);

  beforeEach(async () => {
    stylesheet = document.createElement('style');
    stylesheet.textContent = BOOTSTRAP_STACKING;
    document.head.appendChild(stylesheet);

    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    fixture = TestBed.createComponent(NestedModalsComponent);
    await fixture.whenStable();
  });

  afterEach(() => {
    fixture.destroy();
    stylesheet.remove();
    document.body.classList.remove('modal-open');
    document.body.removeAttribute('style');
  });

  it('leaves a single modal where the stylesheet puts it', () => {
    fixture.componentInstance.first().show();

    expect(backdrops().map(zIndex)).toEqual([1050]);
    expect(zIndex(modal('first'))).toBe(1055);
  });

  it('paints the backdrop of the second modal above the first modal, and the second modal above that', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();

    const [, secondBackdrop] = backdrops();

    expect(zIndex(secondBackdrop)).toBeGreaterThan(zIndex(modal('first')));
    expect(zIndex(modal('second'))).toBeGreaterThan(zIndex(secondBackdrop));
  });

  it('stacks a third level above the second', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();
    fixture.componentInstance.third().show();

    const thirdBackdrop = backdrops()[2];

    expect(zIndex(thirdBackdrop)).toBeGreaterThan(zIndex(modal('second')));
    expect(zIndex(modal('third'))).toBeGreaterThan(zIndex(thirdBackdrop));
  });

  it('stays below Bootstrap popovers (1070) three levels deep', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();
    fixture.componentInstance.third().show();

    expect(zIndex(modal('third'))).toBeLessThan(1070);
  });

  it('gives the first modal its backdrop back when the second one closes', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();
    fixture.componentInstance.second().hide();

    expect(backdrops().map(zIndex)).toEqual([1050]);
    expect(zIndex(modal('first'))).toBe(1055);
  });

  it('puts a modal that was nested back where the stylesheet puts it when it is opened alone', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();
    fixture.componentInstance.second().hide();
    fixture.componentInstance.first().hide();
    fixture.componentInstance.second().show();

    expect(backdrops().map(zIndex)).toEqual([1050]);
    expect(zIndex(modal('second'))).toBe(1055);
  });

  it('adds no backdrop for a nested modal that has it switched off', () => {
    fixture.componentInstance.first().show();
    fixture.componentInstance.bare().show();

    expect(backdrops().map(zIndex)).toEqual([1050]);
  });

  it('does not move anything when the page has no modal stylesheet', () => {
    stylesheet.remove();
    fixture.componentInstance.first().show();
    fixture.componentInstance.second().show();

    expect(backdrops().map(el => el.getAttribute('style'))).toEqual([null, null]);
    expect((modal('second') as HTMLElement).style.zIndex).toBe('');
  });
});
