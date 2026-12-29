import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'demo-datepicker-rtl',
  templateUrl: './rtl.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DemoDatepickerRtlComponent {
  bsInlineValue = new Date();
  bsInlineRangeValue: Date[];

  constructor() {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    this.bsInlineRangeValue = [this.bsInlineValue, endDate];
  }
}
