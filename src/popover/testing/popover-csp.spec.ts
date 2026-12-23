import { ApplicationRef, ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PopoverModule } from '../index';

@Component({
  selector: 'popover-csp-test',
  template: `<button popover="content">trigger</button>`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestPopoverCspComponent {}

// https://github.com/valor-software/ngx-bootstrap/issues/6740
// a Content-Security-Policy without 'unsafe-inline' in style-src drops every write to the style attribute,
// only styles set through the element's style object are applied
describe('popover under a strict Content-Security-Policy', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lays out the opened popover without writing a style attribute', () => {
    const setAttribute = jest.spyOn(Element.prototype, 'setAttribute');

    TestBed.configureTestingModule({
      declarations: [TestPopoverCspComponent],
      imports: [PopoverModule]
    });
    const fixture = TestBed.createComponent(TestPopoverCspComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();

    const styleAttributeWrites = setAttribute.mock.calls.filter(([name]) => name === 'style');
    const popover = document.querySelector('popover-container') as HTMLElement;

    expect(styleAttributeWrites).toEqual([]);
    expect(popover.style.display).toBe('block');
    expect(popover.style.position).toBe('absolute');

    fixture.destroy();
    fixture.nativeElement.remove();
  });
});
