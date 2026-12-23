import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';

import { BsDatepickerModule } from '../bs-datepicker.module';

@Component({
  selector: 'datepicker-in-dropdown-test',
  template: '',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestComponent {
  container?: string;
}

const template = (pickerDirective: string) => `
  <div dropdown [container]="container" [insideClick]="true">
    <button dropdownToggle class="dropdown-toggle">Dropdown</button>
    <ul *dropdownMenu class="dropdown-menu">
      <li><input type="text" class="picker-input" ${pickerDirective}></li>
    </ul>
  </div>
  <h1>Title outside dropdown</h1>
`;

const pickers = [
  { directive: 'bsDatepicker', popup: 'bs-datepicker-container', clicksToSelect: 1 },
  { directive: 'bsDaterangepicker', popup: 'bs-daterangepicker-container', clicksToSelect: 2 }
];

// the picker popup is appended to the body, so it is outside of the dropdown's DOM subtree;
// it must keep its own clicks to itself, or the dropdown takes them for outside clicks (#6736)
for (const picker of pickers) {
  describe(`${picker.directive} in a dropdown menu with insideClick`, () => {
    let fixture: ComponentFixture<TestComponent>;

    const isDropdownOpen = (): boolean => fixture.nativeElement.querySelector('[dropdown]').classList.contains('open');
    const pickerInput = (): HTMLInputElement | null => document.querySelector('.picker-input');
    const popup = (): HTMLElement | null => document.querySelector(picker.popup);

    function settle(): void {
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
    }

    function clickIn(root: HTMLElement | null, selector: string): void {
      const el = root?.querySelector<HTMLElement>(selector);
      if (!el) {
        throw new Error(`"${selector}" is not rendered`);
      }
      el.click();
      settle();
    }

    function openDropdownAndPicker(): void {
      clickIn(fixture.nativeElement, 'button');
      clickIn(document.body, '.picker-input');
    }

    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [TestComponent],
        imports: [BsDropdownModule, BsDatepickerModule]
      });
      TestBed.overrideComponent(TestComponent, { set: { template: template(picker.directive) } });
      fixture = TestBed.createComponent(TestComponent);
    });

    afterEach(() => {
      fixture.destroy();
    });

    for (const container of [undefined, 'body']) {
      describe(`dropdown container: ${container ?? 'inline'}`, () => {
        beforeEach(() => {
          fixture.componentInstance.container = container;
          fixture.detectChanges();
        });

        it('should keep the dropdown open when a date is selected and the picker closes', fakeAsync(() => {
          openDropdownAndPicker();
          expect(isDropdownOpen()).toBe(true);
          expect(popup()).not.toBeNull();

          for (let i = 0; i < picker.clicksToSelect; i++) {
            clickIn(popup(), '[bsDatepickerDayDecorator]:not(.is-other-month)');
          }

          expect(popup()).toBeNull();
          expect(pickerInput()?.value).not.toBe('');
          expect(isDropdownOpen()).toBe(true);
        }));

        it('should keep the dropdown open when the picker is navigated', fakeAsync(() => {
          openDropdownAndPicker();

          clickIn(popup(), 'button.next');

          expect(popup()).not.toBeNull();
          expect(isDropdownOpen()).toBe(true);
        }));

        it('should close the dropdown on a click outside of both', fakeAsync(() => {
          openDropdownAndPicker();

          clickIn(fixture.nativeElement, 'h1');

          expect(isDropdownOpen()).toBe(false);
        }));
      });
    }
  });
}
