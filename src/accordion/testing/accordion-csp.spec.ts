import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AccordionModule } from '../index';

@Component({
  selector: 'accordion-csp-test',
  template: `
    <accordion>
      <accordion-group heading="Panel 1">Content of panel 1</accordion-group>
    </accordion>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestAccordionCspComponent {}

// https://github.com/valor-software/ngx-bootstrap/issues/6740
// a Content-Security-Policy without 'unsafe-inline' in style-src drops every write to the style attribute,
// only styles set through the element's style object are applied
describe('accordion under a strict Content-Security-Policy', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lays out accordion and its panels as blocks without writing a style attribute', () => {
    const setAttribute = jest.spyOn(Element.prototype, 'setAttribute');

    TestBed.configureTestingModule({
      declarations: [TestAccordionCspComponent],
      imports: [AccordionModule]
    });
    const fixture = TestBed.createComponent(TestAccordionCspComponent);
    fixture.detectChanges();

    const styleAttributeWrites = setAttribute.mock.calls.filter(([name]) => name === 'style');
    const accordion: HTMLElement = fixture.nativeElement.querySelector('accordion');
    const panel: HTMLElement = fixture.nativeElement.querySelector('accordion-group');

    expect(styleAttributeWrites).toEqual([]);
    expect(accordion.style.display).toBe('block');
    expect(panel.style.display).toBe('block');
  });
});
