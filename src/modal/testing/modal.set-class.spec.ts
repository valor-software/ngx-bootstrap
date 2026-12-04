import { ApplicationRef, ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BsModalRef, BsModalService } from '../index';

@Component({
  template: '<div>Test Component</div>',
  changeDetection: ChangeDetectionStrategy.Eager
})
class TestModalComponent {}

function dialogClasses(): string[] {
  const dialog = document.querySelector('modal-container .modal-dialog');

  return dialog ? Array.from(dialog.classList) : [];
}

describe('BsModalRef.setClass', () => {
  let appRef: ApplicationRef;
  let modalRef: BsModalRef;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), BsModalService]
    });
    appRef = TestBed.inject(ApplicationRef);
    modalRef = TestBed.inject(BsModalService).show(TestModalComponent, { class: 'modal-sm', animated: false });
  });

  afterEach(() => {
    document.querySelectorAll('modal-container, bs-modal-backdrop').forEach(el => el.remove());
  });

  it('renders the class given to show()', () => {
    expect(dialogClasses()).toEqual(['modal-dialog', 'modal-sm']);
  });

  // #6818: outside an event listener nothing told Angular the class had changed
  it('does not throw NG0100 on the change detection pass after setClass', () => {
    modalRef.setClass('modal-lg');

    expect(() => appRef.tick()).not.toThrow();
  });

  it('renders the new class when called outside an event listener', async () => {
    modalRef.setClass('modal-lg');
    await appRef.whenStable();

    expect(dialogClasses()).toEqual(['modal-dialog', 'modal-lg']);
  });

  it('removes the class when set to an empty string', async () => {
    modalRef.setClass('');
    await appRef.whenStable();

    expect(dialogClasses()).toEqual(['modal-dialog']);
  });

  it('exposes the new class on the container config', () => {
    modalRef.setClass('modal-lg');

    const container = TestBed.inject(BsModalService)['loaders'][0].instance;

    expect(container?.config.class).toBe('modal-lg');
  });
});
