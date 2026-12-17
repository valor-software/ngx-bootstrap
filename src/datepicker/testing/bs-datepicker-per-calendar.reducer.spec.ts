import { Action } from 'ngx-bootstrap/mini-ngrx';
import { TimeUnit } from 'ngx-bootstrap/chronos';
import { bsDatepickerReducer } from '../reducer/bs-datepicker.reducer';
import { BsDatepickerActions } from '../reducer/bs-datepicker.actions';
import { BsDatepickerState, BsDatepickerViewState, initialDatepickerState } from '../reducer/bs-datepicker.state';
import { defaultMonthOptions } from '../reducer/_defaults';
import { BsDatepickerViewMode } from '../models';

/**
 * Pins the per-calendar (viewStates) behaviour of the reducer for range pickers
 * showing two calendars, in both linked and unlinked mode.
 */

const actions = new BsDatepickerActions();

// 15 May 2026 -> initial calendars: May 2026 | June 2026
const START = new Date(2026, 4, 15);

function rangeState(overrides: Partial<BsDatepickerState> = {}): BsDatepickerState {
  return Object.assign({}, initialDatepickerState, {
    displayMonths: 2,
    view: { date: new Date(START.getTime()), mode: 'day' },
    viewStates: undefined,
    selectedRange: [],
    selectedTime: [],
    monthViewOptions: { ...defaultMonthOptions }
  }, overrides) as BsDatepickerState;
}

type Snapshot = { view?: [number, BsDatepickerViewMode]; viewStates?: [number, BsDatepickerViewMode][] };

function snapshot(state: BsDatepickerState): Snapshot {
  return {
    view: state.view ? [state.view.date.getTime(), state.view.mode] : undefined,
    viewStates: state.viewStates?.map(vs => [vs.date.getTime(), vs.mode] as [number, BsDatepickerViewMode])
  };
}

function freeze(state: BsDatepickerState): void {
  Object.freeze(state);
  if (state.view) {
    Object.freeze(state.view);
  }
  if (state.viewStates) {
    state.viewStates.forEach(vs => Object.freeze(vs));
    Object.freeze(state.viewStates);
  }
}

/**
 * Applies one action, asserting the previous state (incl. its viewStates array
 * and entries) is left untouched.
 */
function apply(state: BsDatepickerState, action: Action): BsDatepickerState {
  const viewStatesRef = state.viewStates;
  const before = snapshot(state);
  freeze(state);

  const next = bsDatepickerReducer(state, action);

  expect(state.viewStates).toBe(viewStatesRef);
  expect(snapshot(state)).toEqual(before);
  return next;
}

/** Same chain the effects run: action -> calculate -> format -> flag. */
function dispatch(state: BsDatepickerState, action: Action): BsDatepickerState {
  return [action, actions.calculate(), actions.format(), actions.flag()]
    .reduce((s, a) => apply(s, a), state);
}

function init(overrides: Partial<BsDatepickerState> = {}): BsDatepickerState {
  return [actions.calculate(), actions.format(), actions.flag()]
    .reduce((s, a) => apply(s, a), rangeState(overrides));
}

/** [year, month, mode] per calendar */
function calendars(state: BsDatepickerState): [number, number, BsDatepickerViewMode][] {
  return (state.viewStates ?? []).map((vs: BsDatepickerViewState) =>
    [vs.date.getFullYear(), vs.date.getMonth(), vs.mode] as [number, number, BsDatepickerViewMode]);
}

const navigateStep = (step: TimeUnit, source: number) => actions.navigateStep(step, source);
const changeViewMode = (mode: BsDatepickerViewMode, source: number) => actions.changeViewMode(mode, source);
const navigateTo = (unit: TimeUnit, viewMode: BsDatepickerViewMode, source: number) =>
  actions.navigateTo({ unit, viewMode }, source);

describe('BsDatepickerReducer: per-calendar view states', () => {
  describe('initial calculation', () => {
    it.each([false, true])('two consecutive months (unlinkedCalendars: %s)', (unlinkedCalendars) => {
      const state = init({ unlinkedCalendars });
      expect(calendars(state)).toEqual([[2026, 4, 'day'], [2026, 5, 'day']]);
    });
  });

  describe('linked calendars', () => {
    const linked = () => init({ unlinkedCalendars: false });

    it.each([0, 1])('NAVIGATE_OFFSET forward from calendar %i moves both calendars', (source) => {
      const state = dispatch(linked(), navigateStep({ month: 1 }, source));
      expect(calendars(state)).toEqual([[2026, 5, 'day'], [2026, 6, 'day']]);
    });

    it.each([0, 1])('NAVIGATE_OFFSET back from calendar %i moves both calendars', (source) => {
      const state = dispatch(linked(), navigateStep({ month: -1 }, source));
      expect(calendars(state)).toEqual([[2026, 3, 'day'], [2026, 4, 'day']]);
    });

    it.each([0, 1])('CHANGE_VIEWMODE from calendar %i switches both calendars', (source) => {
      const state = dispatch(linked(), changeViewMode('month', source));
      expect(calendars(state).map(c => c[2])).toEqual(['month', 'month']);
    });

    it.each([0, 1])('NAVIGATE_TO (month pick) from calendar %i keeps calendars one month apart', (source) => {
      let state = dispatch(linked(), changeViewMode('month', source));
      state = dispatch(state, navigateTo({ year: 2027, month: 2 }, 'day', source));
      expect(calendars(state)).toEqual([[2027, 2, 'day'], [2027, 3, 'day']]);
    });
  });

  describe('unlinked calendars', () => {
    const unlinked = () => init({ unlinkedCalendars: true });

    it('NAVIGATE_OFFSET with source 0 moves only the first calendar', () => {
      const state = dispatch(unlinked(), navigateStep({ month: -1 }, 0));
      expect(calendars(state)).toEqual([[2026, 3, 'day'], [2026, 5, 'day']]);
    });

    it('NAVIGATE_OFFSET with source 1 moves only the second calendar', () => {
      const state = dispatch(unlinked(), navigateStep({ month: 1 }, 1));
      expect(calendars(state)).toEqual([[2026, 4, 'day'], [2026, 6, 'day']]);
    });

    it('CHANGE_VIEWMODE with source 0 switches only the first calendar', () => {
      const state = dispatch(unlinked(), changeViewMode('month', 0));
      expect(calendars(state)).toEqual([[2026, 4, 'month'], [2026, 5, 'day']]);
    });

    it('CHANGE_VIEWMODE with source 1 switches only the second calendar', () => {
      const state = dispatch(unlinked(), changeViewMode('month', 1));
      expect(calendars(state)).toEqual([[2026, 4, 'day'], [2026, 5, 'month']]);
    });

    it('NAVIGATE_TO (month pick) with source 0 changes only the first calendar', () => {
      let state = dispatch(unlinked(), changeViewMode('month', 0));
      state = dispatch(state, navigateTo({ year: 2027, month: 2 }, 'day', 0));
      expect(calendars(state)).toEqual([[2027, 2, 'day'], [2026, 5, 'day']]);
    });

    it('NAVIGATE_TO (month pick) with source 1 changes only the second calendar', () => {
      let state = dispatch(unlinked(), changeViewMode('month', 1));
      state = dispatch(state, navigateTo({ year: 2027, month: 2 }, 'day', 1));
      expect(calendars(state)).toEqual([[2026, 4, 'day'], [2027, 2, 'day']]);
    });

    it('NAVIGATE_TO (year pick) with source 1 changes only the second calendar', () => {
      let state = dispatch(unlinked(), changeViewMode('year', 1));
      expect(calendars(state)[1][2]).toEqual('year');

      state = dispatch(state, navigateTo({ year: 2030 }, 'month', 1));
      expect(calendars(state)[0]).toEqual([2026, 4, 'day']);
      const [year, , mode] = calendars(state)[1];
      expect([year, mode]).toEqual([2030, 'month']);
    });
  });

  describe('displayOneMonthRange', () => {
    it('min/max in the same month with displayMonths: 2 gives a single view state', () => {
      let state: BsDatepickerState | undefined;
      expect(() => {
        state = init({
          displayOneMonthRange: true,
          minDate: new Date(2026, 4, 3),
          maxDate: new Date(2026, 4, 25)
        });
      }).not.toThrow();

      expect(calendars(state!)).toEqual([[2026, 4, 'day']]);
      expect(state!.flaggedMonths?.length).toBe(1);
    });

    it('drops a stale second view state', () => {
      const stale = init();
      expect(stale.viewStates?.length).toBe(2);

      const state = dispatch(
        Object.assign({}, stale, {
          displayOneMonthRange: true,
          minDate: new Date(2026, 4, 3),
          maxDate: new Date(2026, 4, 25)
        }),
        navigateStep({ month: 0 }, 0)
      );
      expect(calendars(state)).toEqual([[2026, 4, 'day']]);
    });
  });

  describe('min/max dates with a range picker', () => {
    it('keeps two view states when min/max span several months', () => {
      const state = init({ minDate: new Date(2026, 3, 10), maxDate: new Date(2026, 7, 20) });
      expect(calendars(state)).toEqual([[2026, 4, 'day'], [2026, 5, 'day']]);
    });

    it('keeps two view states when the view date equals maxDate', () => {
      const state = init({ minDate: new Date(2026, 3, 10), maxDate: new Date(START.getTime()) });
      expect(state.viewStates?.length).toBe(2);
    });

    it('keeps two view states with displayOneMonthRange when min/max are in different months', () => {
      const state = init({
        displayOneMonthRange: true,
        minDate: new Date(2026, 3, 10),
        maxDate: new Date(2026, 7, 20)
      });
      expect(state.viewStates?.length).toBe(2);
    });
  });
});
