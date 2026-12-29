import { expect, Locator, test as base } from '@playwright/test';
import { DatepickerPwPo } from '../support/datepicker.pw.po';

const test = base.extend<{ datepickerPo: DatepickerPwPo }>({
  datepickerPo: async ({ page }, use) => {
    const datepickerPo = new DatepickerPwPo(page);
    await use(datepickerPo);
  },
});
test.describe('Datepicker page testing suite', () => {
  let tabSelector: string;

  test.beforeEach(async ({ datepickerPo }) => {
    tabSelector = datepickerPo.getTabSelector('Overview');
    await datepickerPo.navigateTo();
  });

  test.describe('Unlinked calendar', () => {
    let unlinkedCalendars: string;

    test.beforeEach(async ({ datepickerPo }) => {
      unlinkedCalendars = tabSelector + datepickerPo.exampleDemosArr.unlinkedCalendars;
      await datepickerPo.scrollToMenu('Unlinked calendars');
    });

    test('click should open two calendars', async ({ datepickerPo }) => {
      await datepickerPo.clickOnDaterangepickerInput(unlinkedCalendars, 0);
      await datepickerPo.waitForElementToBeVisible('bs-daterangepicker-container');
      await datepickerPo.expectItemVisible('.bs-datepicker-body', 0);
      await datepickerPo.expectItemVisible('.bs-datepicker-body', 1);
    });

    test('when user goes to previous in the left calendar, right one stays the same', async ({ datepickerPo }) => {
      await datepickerPo.clickOnDaterangepickerInput(unlinkedCalendars, 0);
      await datepickerPo.waitForElementToBeVisible('bs-daterangepicker-container');
      await datepickerPo.expectTextInViewInTheHeader(0, 0, 'October');
      await datepickerPo.expectTextInViewInTheHeader(0, 1, '1979');
      await datepickerPo.expectTextInViewInTheHeader(1, 0, 'April');
      await datepickerPo.expectTextInViewInTheHeader(1, 1, '1985');
      await datepickerPo.clickOnNavigation(0, '<');
      await datepickerPo.expectTextInViewInTheHeader(0, 0, 'September');
      await datepickerPo.expectTextInViewInTheHeader(0, 1, '1979');
      await datepickerPo.expectTextInViewInTheHeader(1, 0, 'April');
      await datepickerPo.expectTextInViewInTheHeader(1, 1, '1985');
    });

    test('when user changes mode to month on the calendar, right one stays the same', async ({ datepickerPo }) => {
      await datepickerPo.clickOnDaterangepickerInput(unlinkedCalendars, 0);
      await datepickerPo.waitForElementToBeVisible('bs-daterangepicker-container');
      await datepickerPo.expectTextInViewInTheHeader(0, 0, 'October');
      await datepickerPo.expectTextInViewInTheHeader(0, 1, '1979');
      await datepickerPo.expectTextInViewInTheHeader(1, 0, 'April');
      await datepickerPo.expectTextInViewInTheHeader(1, 1, '1985');
      await datepickerPo.clickOnNavigation(0, 'month');
      await datepickerPo.expectTextInViewInTheHeader(0, 0, '1979');
      await datepickerPo.expectTextInViewInTheBody(0, 'October', true);
      await datepickerPo.expectTextInViewInTheBody(0, 'September', true);
      await datepickerPo.expectTextInViewInTheHeader(1, 0, 'April');
      await datepickerPo.expectTextInViewInTheHeader(1, 1, '1985');
      await datepickerPo.expectTextInViewInTheBody(1, 'October', false);
      await datepickerPo.expectTextInViewInTheBody(1, 'September', false);
    });
  });

  test.describe('Right-to-left', () => {
    // sides of the band that is drawn behind the last date of the range
    const getEndOfRange = (endDate: Locator) => endDate.evaluate((el: HTMLElement) => {
      const { left, right } = getComputedStyle(el, ':before');
      return { left: parseFloat(left), right: parseFloat(right), half: el.offsetWidth / 2 };
    });

    test('range of days enters the end day from the right', async ({ page }) => {
      const endDay = page.locator(tabSelector + ' demo-datepicker-rtl bs-daterangepicker-inline-container span.select-end').first();
      const band = await getEndOfRange(endDay);
      expect(band.right).toBe(0);
      expect(band.left).toBe(4);
    });

    test('range of months enters the end month from the right and stops in the middle of it', async ({ datepickerPo, page }) => {
      await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
      await datepickerPo.clickOnDaterangepickerInput(tabSelector + ' demo-datepicker-min-mode', 0);
      const endMonth = page.locator('bs-daterangepicker-container span.select-end').first();
      const band = await getEndOfRange(endMonth);
      expect(band.right).toBeLessThanOrEqual(0);
      expect(band.left).toBeCloseTo(band.half, 0);
    });
  });

});
