import { TimeChangeEvent, TimepickerComponentState, TimepickerControls } from '../timepicker.models';
import {
  canChangeValue,
  canChangeHours,
  canChangeMinutes,
  canChangeSeconds,
  getControlsValue,
  timepickerControls
} from '../timepicker-controls.util';

function testTime(hours?: number, minutes?: number, seconds?: number) {
  const time = new Date();
  time.setHours(hours || 0);
  time.setMinutes(minutes || 0);
  time.setSeconds(seconds || 0);

  return time;
}

describe('Util: Timepicker-controls', () => {
  let state: TimepickerComponentState;
  let controls: TimepickerControls;
  let event: TimeChangeEvent;

  beforeEach(() => {
    state = {
      min: void 0,
      max: void 0,
      hourStep: 1,
      minuteStep: 5,
      secondsStep: 10,
      readonlyInput: false,
      disabled: false,
      mousewheel: true,
      arrowkeys: true,
      showSpinners: true,
      showMeridian: true,
      showSeconds: false,
      meridians: ['AM', 'PM']
    };

    controls = {
      canIncrementHours: true,
      canIncrementMinutes: true,
      canIncrementSeconds: true,
      canDecrementHours: true,
      canDecrementMinutes: true,
      canDecrementSeconds: true,
      canToggleMeridian: true
    };

    event = {
      step: 1,
      source: ''
    };
  });

  it('canChangeValue method should return false if readonlyInput is true', () => {
    state.readonlyInput = true;

    const result = canChangeValue(state, event);

    expect(result).toEqual(false);
  });

  it('canChangeValue method should return false if disabled is true', () => {
    state.disabled = true;

    const result = canChangeValue(state, event);

    expect(result).toEqual(false);
  });

  it('canChangeValue method should return false if source is wheel and no mousewheel', () => {
    event.source = 'wheel';
    state.mousewheel = false;

    const result = canChangeValue(state, event);

    expect(result).toEqual(false);
  });

  it('canChangeValue method should return false if source is key and no arrowkeys', () => {
    event.source = 'key';
    state.arrowkeys = false;

    const result = canChangeValue(state, event);

    expect(result).toEqual(false);
  });

  it('canChangeValue method should return true if readonlyInput is false and event is empty', () => {
    const result = canChangeValue(state, event);

    expect(result).toEqual(true);
  });

  it('canChangeValue method should return true if readonlyInput is false and no event', () => {
    const result = canChangeValue(state);

    expect(result).toEqual(true);
  });

  it('canChangeHours method should validate ability to change Hours and return true', () => {
    const result = canChangeHours(event, controls);

    expect(result).toEqual(true);
  });

  it('canChangeHours method should validate and return false if no step', () => {
    (event as Partial<TimeChangeEvent>).step = void 0;

    const result = canChangeHours(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeHours method should validate and return false if canIncrementHours is false', () => {
    controls.canIncrementHours = false;

    const result = canChangeHours(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeHours method should validate and return false if step < 0 and canDecrementHours is false', () => {
    controls.canDecrementHours = false;
    event.step = -2;

    const result = canChangeHours(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeMinutes method should validate ability to change Minutes and return true', () => {
    const result = canChangeMinutes(event, controls);

    expect(result).toEqual(true);
  });

  it('canChangeMinutes method should validate and return false if no step', () => {
    event.step = 0;

    const result = canChangeMinutes(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeMinutes method should validate and return false if canIncrementMinutes is false', () => {
    controls.canIncrementMinutes = false;

    const result = canChangeMinutes(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeMinutes method should validate and return false if step < 0 and canDecrementMinutes is false', () => {
    controls.canDecrementMinutes = false;
    event.step = -2;

    const result = canChangeMinutes(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeSeconds method should validate ability to change Seconds and return true', () => {
    const result = canChangeSeconds(event, controls);

    expect(result).toEqual(true);
  });

  it('canChangeSeconds method should validate and return false if no step', () => {
    event.step = 0;

    const result = canChangeSeconds(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeSeconds method should validate and return false if canIncrementSeconds is false', () => {
    controls.canIncrementSeconds = false;

    const result = canChangeSeconds(event, controls);

    expect(result).toEqual(false);
  });

  it('canChangeSeconds method should validate and return false if step < 0 and canDecrementSeconds is false', () => {
    controls.canDecrementSeconds = false;
    event.step = -2;

    const result = canChangeSeconds(event, controls);

    expect(result).toEqual(false);
  });

  it('getControlsValue method should return TimepickerComponentState', () => {
    const result = getControlsValue(state);

    expect(result).toEqual(state);
  });

  it('timepickerControls method should return default data if no value', () => {
    const result = timepickerControls(undefined, state);

    expect(result).toEqual(controls);
  });

  it('timepickerControls method should change canIncrementHours to true', () => {
    state.max = testTime(14);

    const result = timepickerControls(testTime(11), state);

    expect(result.canIncrementHours).toEqual(true);
    expect(result.canToggleMeridian).toEqual(false);
  });

  it('timepickerControls method should change canIncrementHours to false', () => {
    state.max = testTime(14);
    state.showSeconds = true;

    const result = timepickerControls(testTime(17), state);

    expect(result.canIncrementHours).toEqual(false);
    expect(result.canIncrementMinutes).toEqual(false);
  });

  it('timepickerControls method should change canDecrementHours to true', () => {
    state.min = testTime(10);

    const result = timepickerControls(testTime(13), state);

    expect(result.canDecrementHours).toEqual(true);
    expect(result.canToggleMeridian).toEqual(false);
  });

  it('timepickerControls method should change canIncrementHours to false', () => {
    state.min = testTime(10);
    state.showSeconds = true;

    const result = timepickerControls(testTime(9), state);

    expect(result.canDecrementHours).toEqual(false);
    expect(result.canDecrementMinutes).toEqual(false);
  });

  // #6744: min and max are inclusive limits, a step landing exactly on one stays inside the range
  describe('timepickerControls with a step that lands exactly on a limit', () => {
    const at = (hours: number, minutes = 0, seconds = 0) => new Date(2025, 4, 15, hours, minutes, seconds, 0);

    it('should allow decrementing hours from 09:00 down to min 08:00', () => {
      state.min = at(8);

      expect(timepickerControls(at(9), state).canDecrementHours).toEqual(true);
    });

    it('should allow incrementing hours from 17:00 up to max 18:00', () => {
      state.max = at(18);

      expect(timepickerControls(at(17), state).canIncrementHours).toEqual(true);
    });

    it('should not allow stepping hours past the limits', () => {
      state.min = at(8);
      state.max = at(18);

      expect(timepickerControls(at(8, 55), state).canDecrementHours).toEqual(false);
      expect(timepickerControls(at(17, 5), state).canIncrementHours).toEqual(false);
    });

    it('should allow stepping minutes onto the limits when seconds are shown', () => {
      state.showSeconds = true;
      state.min = at(8);
      state.max = at(18);

      expect(timepickerControls(at(8, 5), state).canDecrementMinutes).toEqual(true);
      expect(timepickerControls(at(17, 55), state).canIncrementMinutes).toEqual(true);
    });

    it('should not allow stepping minutes past the limits when seconds are shown', () => {
      state.showSeconds = true;
      state.min = at(8);
      state.max = at(18);

      expect(timepickerControls(at(8, 4), state).canDecrementMinutes).toEqual(false);
      expect(timepickerControls(at(17, 55, 10), state).canIncrementMinutes).toEqual(false);
    });

    it('should allow toggling the meridian onto max', () => {
      state.max = at(18);

      expect(timepickerControls(at(6), state).canToggleMeridian).toEqual(true);
      expect(timepickerControls(at(6, 1), state).canToggleMeridian).toEqual(false);
    });

    it('should allow toggling the meridian onto min', () => {
      state.min = at(6);

      expect(timepickerControls(at(18), state).canToggleMeridian).toEqual(true);
      expect(timepickerControls(at(17, 59), state).canToggleMeridian).toEqual(false);
    });
  });
});
