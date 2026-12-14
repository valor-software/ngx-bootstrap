import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BsDropdownConfig, BsDropdownModule } from '../index';

const template = `
  <div dropdown>
    <button dropdownToggle class="dropdown-toggle">Dropdown</button>
    <ul *dropdownMenu>
      <li><a href="#">One</a></li>
    </ul>
  </div>
  <h1>Title outside dropdown</h1>
`;

@Component({
  selector: 'dropdown-default-config-test',
  template,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class DefaultConfigComponent {}

@Component({
  selector: 'dropdown-component-config-test',
  template,
  providers: [{ provide: BsDropdownConfig, useValue: { autoClose: false } }],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class ComponentConfigComponent {}

// https://github.com/valor-software/ngx-bootstrap/issues/6733
describe('Directive: Dropdown, overriding BsDropdownConfig', () => {
  function openThenClickOutside(component: typeof DefaultConfigComponent, providers: unknown[] = []): DOMTokenList {
    TestBed.configureTestingModule({
      declarations: [DefaultConfigComponent, ComponentConfigComponent],
      imports: [BsDropdownModule],
      providers
    });
    const fixture = TestBed.createComponent(component);
    const element: HTMLElement = fixture.nativeElement;
    fixture.detectChanges();

    element.querySelector('button')?.click();
    fixture.detectChanges();
    const dropdown = element.querySelector('[dropdown]') as HTMLElement;
    expect(dropdown.classList).toContain('open');

    element.querySelector('h1')?.click();
    fixture.detectChanges();

    return dropdown.classList;
  }

  it('closes on an outside click with the default config', () => {
    expect(openThenClickOutside(DefaultConfigComponent)).not.toContain('open');
  });

  it('stays open on an outside click when the host component provides autoClose: false', () => {
    expect(openThenClickOutside(ComponentConfigComponent)).toContain('open');
  });

  it('stays open on an outside click when the application provides autoClose: false', () => {
    const appConfig = [{ provide: BsDropdownConfig, useValue: { autoClose: false } }];

    expect(openThenClickOutside(DefaultConfigComponent, appConfig)).toContain('open');
  });
});
