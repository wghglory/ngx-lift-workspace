import {expect, test} from '@playwright/test';

test.describe('TimelineWizard component', () => {
  test('validates the active form before advancing and restores its values on return', async ({page}) => {
    await page.goto('/clr-lift/components/timeline-wizard');

    const wizard = page.locator('cll-timeline-wizard');
    const next = wizard.getByRole('button', {name: 'Next', exact: true});
    const cpu = wizard.locator('#service-cpu');

    await expect(wizard.locator('#operator-name')).toHaveValue('my-operator');
    await next.click();
    await expect(cpu).toHaveValue('2');

    await cpu.fill('');
    await next.click();
    await expect(cpu).toHaveClass(/ng-invalid/);
    await expect(wizard.locator('app-configure-runtime-prop')).toHaveCount(0);

    await cpu.fill('7');
    await next.click();
    await expect(wizard.locator('app-configure-runtime-prop')).toBeVisible();
    await wizard.getByRole('button', {name: 'Previous', exact: true}).click();
    await expect(cpu).toHaveValue('7');
  });
});
