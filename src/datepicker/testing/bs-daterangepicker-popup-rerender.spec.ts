import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection, ViewChild } from '@angular/core';

import { BsDatepickerDirective } from '../bs-datepicker.component';
import { BsDaterangepickerDirective } from '../bs-daterangepicker.component';
import { BsDaterangepickerConfig } from '../bs-daterangepicker.config';
import { BsDatepickerModule } from '../bs-datepicker.module';

@Component({
  selector: 'test-cmp',
  template: `
    <input type="text" id="one-month"
           bsDaterangepicker
           #oneMonth="bsDaterangepicker"
           [maxDate]="today"
           [bsConfig]="{ isAnimated: false, displayOneMonthRange: true }">
    <input type="text" id="range"
           bsDaterangepicker
           #range="bsDaterangepicker"
           [bsConfig]="{ isAnimated: false }">
    <input type="text" id="single"
           bsDatepicker
           #single="bsDatepicker"
           [bsConfig]="{ isAnimated: false, withTimepicker: true, keepDatepickerOpened: true }">`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
class TestComponent {
  @ViewChild('oneMonth', { static: false }) oneMonth!: BsDaterangepickerDirective;
  @ViewChild('range', { static: false }) range!: BsDaterangepickerDirective;
  @ViewChild('single', { static: false }) single!: BsDatepickerDirective;

  today = new Date();
}

function selectableDays(): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>('bs-days-calendar-view:first-of-type td span[bsdatepickerdaydecorator]')
  ).filter(day => !day.classList.contains('disabled') && !day.classList.contains('is-other-month'));
}

function calendarTitles(): string[] {
  return Array.from(document.querySelectorAll('bs-days-calendar-view button.current'))
    .map(button => button.textContent?.trim() ?? '');
}

describe('daterangepicker popup re-rendering (zoneless)', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestComponent],
      imports: [BsDatepickerModule],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    await fixture.whenStable();
  });

  afterEach(() => {
    fixture.destroy();
    document.querySelectorAll('bs-datepicker-container, bs-daterangepicker-container')
      .forEach(container => container.remove());
  });

  it('keeps both calendars linked when a full config omits unlinkedCalendars', async () => {
    const { unlinkedCalendars, ...previousOptions } = new BsDaterangepickerConfig();
    expect(unlinkedCalendars).toBe(false);
    const config: BsDaterangepickerConfig = previousOptions;
    const picker = fixture.componentInstance.range;
    picker.bsConfig = config;
    picker.bsValue = [new Date(2026, 11, 10), new Date(2026, 11, 20)];
    picker.show();
    await fixture.whenStable();
    expect(calendarTitles()).toEqual(['December', '2026', 'January', '2027']);

    document.querySelector<HTMLButtonElement>('bs-days-calendar-view button.previous')?.click();
    await fixture.whenStable();
    expect(calendarTitles()).toEqual(['November', '2026', 'December', '2026']);
  });

  it('completes a range when the first click grows a one-month popup to two months', async () => {
    const picker = fixture.componentInstance.oneMonth;
    picker.show();
    await fixture.whenStable();
    expect(document.querySelectorAll('bs-days-calendar-view').length).toBe(1);

    const first = selectableDays()[0];
    const firstDay = Number(first.textContent);
    first.click();
    await fixture.whenStable();

    expect(document.querySelectorAll('bs-days-calendar-view').length).toBe(2);

    selectableDays().find(day => Number(day.textContent) === firstDay)?.click();
    await fixture.whenStable();

    const [start, end] = (document.getElementById('one-month') as HTMLInputElement).value.split(' - ');
    expect(new Date(start).getDate()).toBe(firstDay);
    expect(end).toBe(start);
    expect(document.querySelector('bs-daterangepicker-container')).toBeNull();
  });

  it('removes the range highlight from an open popup when the value is cleared from outside', async () => {
    const picker = fixture.componentInstance.range;
    picker.bsValue = [new Date(2026, 11, 10), new Date(2026, 11, 20)];
    picker.show();
    await fixture.whenStable();
    expect(document.querySelectorAll('.in-range, .select-start, .select-end').length).toBeGreaterThan(0);

    picker.bsValue = [];
    await fixture.whenStable();

    expect(document.querySelectorAll('.in-range, .select-start, .select-end').length).toBe(0);
  });

  it('moves an open popup to the month of a value set from outside', async () => {
    const picker = fixture.componentInstance.single;
    picker.bsValue = new Date(2026, 11, 9);
    picker.show();
    await fixture.whenStable();
    expect(calendarTitles().join(' ')).toContain('December');

    picker.bsValue = new Date(2025, 2, 5);
    await fixture.whenStable();

    expect(calendarTitles().join(' ')).toContain('March');
    expect(document.querySelector('bs-days-calendar-view span.selected')?.textContent?.trim()).toBe('5');
  });
});
