import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BsDatepickerDirective } from '../bs-datepicker.component';
import { BsDatepickerModule } from '../bs-datepicker.module';
import { BsDaterangepickerDirective } from '../bs-daterangepicker.component';

/**
 * Issue #6734: an author writes `<input readonly bsDatepicker>` and the user can still type into the field.
 * A readonly input must stay readonly (no typing), while the calendar stays usable -
 * `isDisabled` is the option that turns the calendar off too.
 */
@Component({
  selector: 'test-cmp',
  template: `
    <input id="static" type="text" readonly bsDatepicker #staticPicker="bsDatepicker">
    <input id="bound" type="text" bsDatepicker [readonly]="readonly">
    <input id="plain" type="text" bsDatepicker>
    <input id="disabled" type="text" readonly bsDatepicker [isDisabled]="isDisabled">

    <input id="rangeStatic" type="text" readonly bsDaterangepicker #staticRange="bsDaterangepicker">
    <input id="rangeBound" type="text" bsDaterangepicker [readonly]="readonly">
    <input id="rangePlain" type="text" bsDaterangepicker>
    <input id="rangeDisabled" type="text" readonly bsDaterangepicker [isDisabled]="isDisabled">
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestComponent {
  @ViewChild('staticPicker') staticPicker: BsDatepickerDirective;
  @ViewChild('staticRange') staticRange: BsDaterangepickerDirective;
  readonly = true;
  isDisabled = false;
}

describe('datepicker readonly input (issue #6734):', () => {
  let fixture: ComponentFixture<TestComponent>;

  // what the browser asks before it lets the user type: the `readOnly` DOM property mirrors the attribute
  const isReadonly = (id: string): boolean =>
    (fixture.nativeElement.querySelector(`#${id}`) as HTMLInputElement).readOnly;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestComponent],
      imports: [BsDatepickerModule]
    }).compileComponents();
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
  });

  describe.each([
    ['bsDatepicker', ''],
    ['bsDaterangepicker', 'range']
  ])('%s', (_name: string, prefix: string) => {
    const id = (name: string): string => (prefix ? `${prefix}${name[0].toUpperCase()}${name.slice(1)}` : name);

    it('keeps an input readonly when the author wrote the readonly attribute', () => {
      expect(isReadonly(id('static'))).toBe(true);
    });

    it('follows a [readonly] binding in both directions', () => {
      expect(isReadonly(id('bound'))).toBe(true);

      fixture.componentInstance.readonly = false;
      fixture.detectChanges();
      expect(isReadonly(id('bound'))).toBe(false);

      fixture.componentInstance.readonly = true;
      fixture.detectChanges();
      expect(isReadonly(id('bound'))).toBe(true);
    });

    it('leaves an input without readonly editable', () => {
      expect(isReadonly(id('plain'))).toBe(false);
    });

    it('does not drop the author\'s readonly when isDisabled goes on and off again', () => {
      fixture.componentInstance.isDisabled = true;
      fixture.detectChanges();
      expect(isReadonly(id('disabled'))).toBe(true);

      fixture.componentInstance.isDisabled = false;
      fixture.detectChanges();
      expect(isReadonly(id('disabled'))).toBe(true);
    });
  });

  it('bsDatepicker: a readonly input still takes a date picked in the calendar', () => {
    const picker = fixture.componentInstance.staticPicker;
    picker.show();
    fixture.detectChanges();
    expect(document.querySelector('bs-datepicker-container')).not.toBeNull();

    const day = document.querySelector('bs-datepicker-container [bsDatepickerDayDecorator]:not(.is-other-month)') as HTMLElement;
    day.click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('#static') as HTMLInputElement;
    expect(input.value).not.toBe('');
    expect(input.readOnly).toBe(true);
  });

  it('bsDaterangepicker: a readonly input still opens the calendar', () => {
    fixture.componentInstance.staticRange.show();
    fixture.detectChanges();

    expect(document.querySelector('bs-daterangepicker-container')).not.toBeNull();
  });
});
