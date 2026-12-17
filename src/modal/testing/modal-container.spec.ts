import { Component } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';

import { BsModalService, MODAL_CONFIG_DEFAULT_OVERRIDE } from '../index';

@Component({
  template: '<div class="modal-body">Test Modal Content</div>',
  standalone: true
})
class TestModalComponent {}

describe('BsModalService: container option', () => {
  let service: BsModalService;
  let host: HTMLElement;

  const modalEl = () => document.querySelector('modal-container');
  const backdropEl = () => document.querySelector('bs-modal-backdrop');

  function setup(defaults?: object): void {
    TestBed.configureTestingModule({
      providers: defaults ? [{ provide: MODAL_CONFIG_DEFAULT_OVERRIDE, useValue: defaults }] : []
    });
    service = TestBed.inject(BsModalService);
  }

  beforeEach(() => {
    host = document.createElement('div');
    host.id = 'modal-host';
    document.body.appendChild(host);
  });

  afterEach(fakeAsync(() => {
    service.hide();
    tick(1000);
    host.remove();
  }));

  it('appends the modal and its backdrop to the body by default', () => {
    setup();
    service.show(TestModalComponent, { animated: false });

    expect(modalEl()?.parentElement).toBe(document.body);
    expect(backdropEl()?.parentElement).toBe(document.body);
  });

  it('appends the modal and its backdrop to the element matching a selector', () => {
    setup();
    service.show(TestModalComponent, { animated: false, container: '#modal-host' });

    expect(modalEl()?.parentElement).toBe(host);
    expect(backdropEl()?.parentElement).toBe(host);
  });

  it('appends the modal and its backdrop to a given element', () => {
    setup();
    service.show(TestModalComponent, { animated: false, container: host });

    expect(modalEl()?.parentElement).toBe(host);
    expect(backdropEl()?.parentElement).toBe(host);
  });

  it('appends to an element inside a shadow root, which a selector cannot reach', () => {
    setup();
    const inner = document.createElement('div');
    host.attachShadow({ mode: 'open' }).appendChild(inner);

    service.show(TestModalComponent, { animated: false, container: inner });

    expect(inner.querySelector('modal-container')).not.toBeNull();
    expect(inner.querySelector('bs-modal-backdrop')).not.toBeNull();
  });

  it('falls back to the body when the selector matches nothing', () => {
    setup();
    service.show(TestModalComponent, { animated: false, container: '#no-such-element' });

    expect(modalEl()?.parentElement).toBe(document.body);
    expect(backdropEl()?.parentElement).toBe(document.body);
  });

  it('takes the container from the default config override', () => {
    setup({ container: '#modal-host' });
    service.show(TestModalComponent, { animated: false });

    expect(modalEl()?.parentElement).toBe(host);
  });

  it('removes the modal and its backdrop from the container on hide', fakeAsync(() => {
    setup();
    const modalRef = service.show(TestModalComponent, { animated: false, container: host });
    tick();

    modalRef.hide();
    tick(1000);

    expect(host.children.length).toBe(0);
  }));

  it('keeps the scroll lock on the body while the modal is in a container', () => {
    setup();
    service.show(TestModalComponent, { animated: false, container: host });

    expect(document.body.classList.contains('modal-open')).toBe(true);
  });
});
