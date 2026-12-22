import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BsDropdownModule } from '../index';

@Component({
  selector: 'dropdown-csp-test',
  template: `
    <div dropdown container="body">
      <button dropdownToggle class="dropdown-toggle">Dropdown</button>
      <ul *dropdownMenu class="dropdown-menu">
        <li><a href="#">One</a></li>
      </ul>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestDropdownCspComponent {}

// https://github.com/valor-software/ngx-bootstrap/issues/6740
// a Content-Security-Policy without 'unsafe-inline' in style-src drops every write to the style attribute,
// only styles set through the element's style object are applied
describe('dropdown under a strict Content-Security-Policy', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lays out the opened menu container without writing a style attribute', () => {
    const setAttribute = jest.spyOn(Element.prototype, 'setAttribute');

    TestBed.configureTestingModule({
      declarations: [TestDropdownCspComponent],
      imports: [BsDropdownModule]
    });
    const fixture = TestBed.createComponent(TestDropdownCspComponent);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();

    const styleAttributeWrites = setAttribute.mock.calls.filter(([name]) => name === 'style');
    const container = document.querySelector('bs-dropdown-container') as HTMLElement;

    expect(styleAttributeWrites).toEqual([]);
    expect(container.style.display).toBe('block');
    expect(container.style.position).toBe('absolute');
    expect(container.style.zIndex).toBe('1040');

    fixture.destroy();
  });
});
