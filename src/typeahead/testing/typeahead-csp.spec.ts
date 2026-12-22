import { ApplicationRef, ChangeDetectionStrategy, Component } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { TypeaheadModule } from '../index';

@Component({
  selector: 'typeahead-csp-test',
  template: `<input [(ngModel)]="selected" [typeahead]="states" [isAnimated]="false">`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestTypeaheadCspComponent {
  selected = '';
  states = ['Alabama', 'Alaska'];
}

// https://github.com/valor-software/ngx-bootstrap/issues/6740
// a Content-Security-Policy without 'unsafe-inline' in style-src drops every write to the style attribute,
// only styles set through the element's style object are applied
describe('typeahead under a strict Content-Security-Policy', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lays out the opened matches list without writing a style attribute', fakeAsync(() => {
    const setAttribute = jest.spyOn(Element.prototype, 'setAttribute');

    TestBed.configureTestingModule({
      declarations: [TestTypeaheadCspComponent],
      imports: [TypeaheadModule, FormsModule]
    });
    const fixture = TestBed.createComponent(TestTypeaheadCspComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'Ala';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    tick(100);
    fixture.detectChanges();
    TestBed.inject(ApplicationRef).tick();

    const styleAttributeWrites = setAttribute.mock.calls.filter(([name]) => name === 'style');
    const container = fixture.nativeElement.querySelector('typeahead-container') as HTMLElement;

    expect(styleAttributeWrites).toEqual([]);
    expect(container.style.display).toBe('block');
    expect(container.style.position).toBe('absolute');

    fixture.destroy();
    fixture.nativeElement.remove();
    tick(100);
  }));
});
