import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BsDaterangepickerDirective } from '../bs-daterangepicker.component';
import { BsDaterangepickerConfig } from '../bs-daterangepicker.config';
import { BsDatepickerModule } from '../bs-datepicker.module';

@Component({
  selector: 'test-cmp',
  template: `<input type="text" bsDaterangepicker [bsConfig]="bsConfig" [bsValue]="value">`,
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
class TestComponent {
  @ViewChild(BsDaterangepickerDirective, { static: false }) daterangepicker: BsDaterangepickerDirective;
  bsConfig: Partial<BsDaterangepickerConfig> = {};
  value: Date[] = [];
}

/** Range classes of every cell of the first calendar, keyed by the cell label. */
function rangeClassesByLabel(view: string): Record<string, string[]> {
  const calendar = document.querySelector(view);
  const cells = Array.from(calendar?.querySelectorAll('td span') ?? []);

  return cells.reduce((acc: Record<string, string[]>, cell) => {
    acc[cell.textContent?.trim() ?? ''] = ['select-start', 'in-range', 'select-end']
      .filter(className => cell.classList.contains(className));

    return acc;
  }, {});
}

describe('daterangepicker minMode range styling (#6790):', () => {
  let fixture: ComponentFixture<TestComponent>;

  function showWith(minMode: 'month' | 'year', value: Date[]): void {
    fixture = TestBed.createComponent(TestComponent);
    fixture.componentInstance.bsConfig = { minMode, animated: false };
    fixture.componentInstance.value = value;
    fixture.detectChanges();
    fixture.componentInstance.daterangepicker.show();
    fixture.detectChanges();
  }

  beforeEach(() => TestBed.configureTestingModule({
    declarations: [TestComponent],
    imports: [BsDatepickerModule]
  }).compileComponents());

  afterEach(() => {
    fixture.componentInstance.daterangepicker.hide();
    fixture.destroy();
  });

  it('marks the start, the end and the months between them when minMode is "month"', () => {
    showWith('month', [new Date(2020, 5, 15), new Date(2020, 8, 20)]);

    const classes = rangeClassesByLabel('bs-month-calendar-view');

    expect(classes['May']).toEqual([]);
    expect(classes['June']).toEqual(['select-start']);
    expect(classes['July']).toEqual(['in-range']);
    expect(classes['August']).toEqual(['in-range']);
    expect(classes['September']).toEqual(['in-range', 'select-end']);
    expect(classes['October']).toEqual([]);
  });

  it('marks the start, the end and the years between them when minMode is "year"', () => {
    showWith('year', [new Date(2018, 5, 15), new Date(2021, 8, 20)]);

    const classes = rangeClassesByLabel('bs-years-calendar-view');

    expect(classes['2017']).toEqual([]);
    expect(classes['2018']).toEqual(['select-start']);
    expect(classes['2019']).toEqual(['in-range']);
    expect(classes['2020']).toEqual(['in-range']);
    expect(classes['2021']).toEqual(['in-range', 'select-end']);
    expect(classes['2022']).toEqual([]);
  });

  it('marks no month as in range while only the start of the range is chosen', () => {
    showWith('month', [new Date(2020, 5, 15)]);

    const classes = rangeClassesByLabel('bs-month-calendar-view');

    expect(classes['June']).toEqual(['select-start']);
    expect(classes['July']).toEqual([]);
  });
});
