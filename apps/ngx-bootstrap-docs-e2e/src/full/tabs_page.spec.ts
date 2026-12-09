import { test, expect, Page } from '@playwright/test';

// every demo is rendered twice: in the visible Overview tab and in the hidden Examples tab
const overviewDemo = (page: Page, demoSelector: string) => page.locator(`tab[heading="Overview"] ${demoSelector}`);

test.describe('Tabs demo page: order, selection and keyboard', () => {
  test.beforeEach(async ({ page }) => {
    // relative to baseURL, which already ends with /ngx-bootstrap/
    await page.goto('components/tabs');
  });

  test.describe('Basic demo', () => {
    test('renders tab headings in template order with the first tab selected', async ({ page }) => {
      const demo = overviewDemo(page, 'demo-tabs-basic');
      const tabLinks = demo.getByRole('tab');

      await expect(tabLinks).toHaveText(['Basic title', 'Basic Title 1', 'Basic Title 2']);
      await expect(tabLinks.nth(0)).toHaveAttribute('aria-selected', 'true');
      await expect(tabLinks.nth(1)).toHaveAttribute('aria-selected', 'false');
      await expect(tabLinks.nth(2)).toHaveAttribute('aria-selected', 'false');
      await expect(demo.locator('tab.active')).toHaveText('Basic content');
    });

    test('clicking a tab selects it, deselects the previous one and shows its content', async ({ page }) => {
      const demo = overviewDemo(page, 'demo-tabs-basic');
      const tabLinks = demo.getByRole('tab');

      await tabLinks.nth(1).click();

      await expect(tabLinks.nth(1)).toHaveClass(/\bactive\b/);
      await expect(tabLinks.nth(1)).toHaveAttribute('aria-selected', 'true');
      await expect(tabLinks.nth(0)).not.toHaveClass(/\bactive\b/);
      await expect(tabLinks.nth(0)).toHaveAttribute('aria-selected', 'false');
      await expect(demo.locator('.nav-link.active')).toHaveCount(1);
      await expect(demo.locator('tab.active')).toHaveText('Basic content 1');
    });

    test('right and left arrow keys move focus between tab headings', async ({ page }) => {
      const tabLinks = overviewDemo(page, 'demo-tabs-basic').getByRole('tab');

      await tabLinks.nth(0).focus();
      await page.keyboard.press('ArrowRight');
      await expect(tabLinks.nth(1)).toBeFocused();

      await page.keyboard.press('ArrowLeft');
      await expect(tabLinks.nth(0)).toBeFocused();
    });
  });

  test.describe('Dynamic demo', () => {
    const initialHeadings = ['Static title', 'Dynamic Title 1', 'Dynamic Title 2', 'Dynamic Title 3'];

    test('a tab added at runtime is appended after the existing ones', async ({ page }) => {
      const demo = overviewDemo(page, 'demo-tabs-dynamic');
      const tabLinks = demo.getByRole('tab');
      await expect(tabLinks).toContainText(initialHeadings);

      await demo.getByRole('button', { name: 'Add new tab' }).click();

      await expect(tabLinks).toContainText([...initialHeadings, 'Dynamic Title 4']);
    });

    test('removing a removable tab keeps the remaining ones in order', async ({ page }) => {
      const demo = overviewDemo(page, 'demo-tabs-dynamic');
      const tabLinks = demo.getByRole('tab');
      await expect(tabLinks).toContainText(initialHeadings);

      await tabLinks.filter({ hasText: 'Dynamic Title 3' }).locator('.bs-remove-tab').click();

      await expect(tabLinks).toContainText(['Static title', 'Dynamic Title 1', 'Dynamic Title 2']);
      await expect(demo.locator('tab')).toHaveCount(3);
    });
  });
});
