import { Renderer2 } from '@angular/core';

import { registerEscClick } from '../triggers';

/** listens on the real document, the way the renderer of the platform does */
const renderer = {
  listen: (target: string, eventName: string, handler: (event: Event) => void) => {
    const listener = (event: Event) => {
      if ((event as KeyboardEvent).key === 'Escape') {
        handler(event);
      }
    };
    document.addEventListener('keyup', listener);

    return () => document.removeEventListener('keyup', listener);
  }
} as unknown as Renderer2;

function pressEsc(element: Element | Document): void {
  element.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', bubbles: true }));
}

describe('registerEscClick', () => {
  let host: HTMLInputElement;
  let popup: HTMLElement;
  let hide: jest.Mock;
  let unsubscribe: () => void;

  beforeEach(() => {
    host = document.createElement('input');
    popup = document.createElement('div');
    popup.innerHTML = `
      <button class="next">next</button>
      <input class="hours">
      <textarea></textarea>
      <select><option>1</option></select>
    `;
    document.body.appendChild(host);
    document.body.appendChild(popup);

    hide = jest.fn();
    unsubscribe = registerEscClick(renderer, { targets: [popup, host], outsideEsc: true, hide }) as () => void;
  });

  afterEach(() => {
    unsubscribe();
    host.remove();
    popup.remove();
  });

  it('hides on Escape pressed outside', () => {
    pressEsc(document.body);

    expect(hide).toHaveBeenCalledTimes(1);
  });

  // the navigation buttons of a datepicker keep the focus after a click, Escape has to close it from there
  it('hides on Escape pressed on a button inside the popup', () => {
    pressEsc(popup.querySelector('button') as HTMLElement);

    expect(hide).toHaveBeenCalledTimes(1);
  });

  it('leaves Escape pressed on the host to the host', () => {
    pressEsc(host);

    expect(hide).not.toHaveBeenCalled();
  });

  it.each(['input', 'textarea', 'select'])('leaves Escape pressed in a %s inside the popup alone', selector => {
    pressEsc(popup.querySelector(selector) as HTMLElement);

    expect(hide).not.toHaveBeenCalled();
  });

  it('does not listen without outsideEsc', () => {
    unsubscribe();
    unsubscribe = registerEscClick(renderer, { targets: [popup, host], outsideEsc: false, hide }) as () => void;

    pressEsc(document.body);

    expect(hide).not.toHaveBeenCalled();
  });
});
