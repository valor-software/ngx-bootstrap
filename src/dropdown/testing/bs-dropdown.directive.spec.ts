import { Component, DebugElement, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { BsDropdownConfig, BsDropdownDirective, BsDropdownModule } from '../index';

@Component({
  selector: 'dropdown-test',
  template: '',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestDropdownComponent {
  isOpen = false;
  dropup = false;
  isDisabled = false;
  autoClose = true;
  isOpenChangeValue = false;
  insideClick = false;
  container = '';
  placement = '';

  constructor(config: BsDropdownConfig) {
    Object.assign(this, config);
  }
}

const defaultHtml = `
  <div dropdown [container]="container" [isDisabled]="isDisabled"
                [dropup]="dropup"
                (isOpenChange)="isOpenChangeValue = true"
                [(isOpen)]="isOpen"
                [insideClick]="insideClick"
                [autoClose]="autoClose">
    <button aria-expanded="false" dropdownToggle class="dropdown-toggle">Dropdown</button>
    <ul *dropdownMenu class="dropdown-menu">
      <li><a href="#" class="dropdown-item">One</a></li>
      <li><a href="#" class="dropdown-item">Two</a></li>
      <li>Three</li>
    </ul>
  </div>
  <h1>Title outside dropdown</h1>
`;

describe('Directive: Dropdown', () => {
  let fixture: ComponentFixture<TestDropdownComponent>;
  let element: HTMLElement;
  let context: TestDropdownComponent;
  let directive: BsDropdownDirective;
  beforeEach((() => {
    TestBed.configureTestingModule({
      declarations: [TestDropdownComponent],
      imports: [
        BsDropdownModule
      ]
    });
    TestBed.overrideComponent(TestDropdownComponent, {
      set: {template: defaultHtml}
    });
    fixture = TestBed.createComponent(TestDropdownComponent);
    element = fixture.nativeElement;
    context = fixture.componentInstance;
    // get the typeahead directive instance
    const inputs = fixture.debugElement.queryAll(
      By.directive(BsDropdownDirective)
    );
    directive = inputs.map(
      (de: DebugElement) =>
        de.injector.get<BsDropdownDirective>(BsDropdownDirective)
    )[0];
    fixture.detectChanges();
  }));

  afterAll(async () => {
    await new Promise<void>(resolve => setTimeout(() => resolve(), 500)); // avoid jest open handle error
  });

  it('should be closed by default', () => {
    const dropdown = element.querySelector('[dropdown]');
    expect(dropdown?.classList).not.toContain('open');
  });

  it('autoClose value should be true by default', () => {
    expect(directive.autoClose()).toBeTruthy();
  });

  it('insideClick value should be true by default', () => {
    expect(directive.insideClick()).toBeFalsy();
  });

  it('should be opened if isOpen === true and toggle on isOpen changes', () => {
    context.isOpen = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    context.isOpen = false;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    context.isOpen = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
  });

  it('should toggle by click', () => {
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  });

  it('should be closed if was opened by click and then isOpen === false was set', () => {
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    context.isOpen = false;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  });

  it('should close by click on any element inside the dropdown', fakeAsync(() => {
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');

    tick();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should close by click on any element outside the dropdown', () => {
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    element.querySelector('h1')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  });

  it('should be opened if isOpen === true and toggle on isOpen changes', () => {
    context.isOpen = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    context.isOpen = false;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  });

  it('should change and update isOpen when it is opened or closed', fakeAsync(() => {
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    expect(context.isOpen).toBe(true);

    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain(
      'open'
    );
    expect(context.isOpen).toBe(false);
  }));

  it('should has class dropup if property dropup equal true', () => {
    context.dropup = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('dropup');
  });

  it('should not open if isDisabled equal true', () => {
    context.isDisabled = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    context.isDisabled = false;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
  });

  it('should close if only dropdown button was clicked if autoClose equal false', fakeAsync(() => {
    context.autoClose = false;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    tick();

    element.querySelector('h1')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should not close by click on menu item if autoClose equal true', fakeAsync(() => {
    context.autoClose = true;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('value isOpenChange emits event', () => {
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    expect(context.isOpenChangeValue).toBeTruthy();
  });

  it('should close if only dropdown button was clicked if autoClose equal false', fakeAsync(() => {
    context.autoClose = false;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('h1')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should not close by click on menu item if insideClick equal true', fakeAsync(() => {
    context.insideClick = true;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('ul')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');

    tick();
    element.querySelector('h1')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should close by click on menu item if insideClick equal false', fakeAsync(() => {
    context.insideClick = false;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should close by click on menu item if insideClick equal false', fakeAsync(() => {
    context.insideClick = false;
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
  }));

  it('should change aria-expanded property, when dropdown was opened', fakeAsync(() => {
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    expect(element.querySelector('[dropdownToggle]')?.getAttribute('aria-expanded')).toEqual('true');
    tick();
    element.querySelector('li')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdownToggle]')?.getAttribute('aria-expanded')).toEqual('false');
  }));

  it('should change disabled property, when dropdown was opened', fakeAsync(() => {
    context.isDisabled = true;
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).not.toContain('open');
    expect(element.querySelector('[dropdownToggle]')?.getAttribute('disabled')).toEqual('true');
  }));

  it('should open if container is body', fakeAsync(() => {
    context.container = 'body';
    fixture.detectChanges();
    element.querySelector('button')?.click();
    tick();
    fixture.detectChanges();
    expect(document.body.querySelector('bs-dropdown-container .dropdown-menu')).toBeTruthy();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(document.body.querySelector('bs-dropdown-container')).toBeNull();
  }));

  for (const container of ['', 'body']) {
    it(`should leave arrow keys to form controls (${container || 'inline'})`, fakeAsync(() => {
      context.container = container;
      fixture.detectChanges();
      element.querySelector('button')?.click();
      tick();
      fixture.detectChanges();

      const menu = document.querySelector('.dropdown-menu') as HTMLElement;
      const input = document.createElement('input');
      input.type = 'number';
      for (const control of [input, document.createElement('textarea'), document.createElement('select')]) {
        menu.appendChild(control);
        control.focus();
        for (const key of ['ArrowDown', 'ArrowUp']) {
          const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
          control.dispatchEvent(event);
          expect(event.defaultPrevented).toBe(false);
          expect(document.activeElement).toBe(control);
        }
      }
      element.querySelector('button')?.click();
      tick();
    }));

    it(`should navigate from the focused item after Tab and re-entry (${container || 'inline'})`, fakeAsync(() => {
      context.container = container;
      fixture.detectChanges();
      const toggle = element.querySelector('button') as HTMLButtonElement;
      toggle.click();
      tick();
      fixture.detectChanges();

      const menu = document.querySelector('.dropdown-menu') as HTMLElement;
      const items = menu.querySelectorAll<HTMLElement>('.dropdown-item');
      const press = (target: HTMLElement, key: string) => {
        target.dispatchEvent(new KeyboardEvent('keydown', {
          key, keyCode: key === 'ArrowDown' ? 40 : 38, bubbles: true, cancelable: true
        }));
      };

      toggle.focus();
      press(toggle, 'ArrowDown');
      expect(document.activeElement).toBe(items[0]);

      // Tab changes focus without sending an arrow key to the dropdown.
      items[1].focus();
      press(items[1], 'ArrowUp');
      expect(document.activeElement).toBe(items[0]);
      press(items[0], 'ArrowDown');
      expect(document.activeElement).toBe(items[1]);

      toggle.focus();
      press(toggle, 'ArrowDown');
      expect(document.activeElement).toBe(items[0]);
      toggle.click();
      tick();
    }));
  }

  it('should open if isBs3 method return true', fakeAsync(() => {
    context.placement = 'bottom';
    const tempVal = (window as never)['__theme'];
    // eslint-disable-next-line
    (window as any)['__theme'] = 'bs4';
    fixture.detectChanges();
    element.querySelector('button')?.click();
    fixture.detectChanges();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    expect(element.querySelector('[dropdownToggle]')?.getAttribute('aria-expanded')).toEqual('true');
    tick();
    expect(element.querySelector('[dropdown]')?.classList).toContain('open');
    // eslint-disable-next-line
    (window as any)['__theme'] = tempVal;
  }));
});
