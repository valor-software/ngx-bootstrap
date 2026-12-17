import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'demo-timepicker-min-max',
  templateUrl: './min-max.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class DemoTimepickerMinMaxComponent {
  myTime: Date = new Date();
  minTime: Date = new Date();
  maxTime: Date = new Date();

  constructor() {
    // whole minutes: seconds the picker does not show must not decide whether 08:00 or 23:55 is in range
    this.myTime.setSeconds(0, 0);
    this.minTime.setHours(8, 0, 0, 0);
    this.maxTime.setHours(23, 55, 0, 0);
  }
}
