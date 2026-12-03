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

  test('keeps the review step after a started submission fails and finishes once on retry', async ({page}) => {
    await page.route('https://randomuser.me/api', (route) => route.fulfill({status: 503, json: {}}));
    const messages: string[] = [];
    page.on('dialog', async (dialog) => {
      messages.push(dialog.message());
      await dialog.accept();
    });
    await page.goto('/clr-lift/components/timeline-wizard');
    const wizard = page.locator('cll-timeline-wizard');
    const next = wizard.getByRole('button', {name: 'Next', exact: true});
    await next.click();
    await expect(wizard.locator('#service-cpu')).toHaveValue('2');
    await next.click();
    await expect(wizard.locator('app-configure-runtime-prop')).toBeVisible();
    await next.click();
    const finish = wizard.getByRole('button', {name: 'Finish', exact: true});
    await finish.click();
    await expect(wizard.locator('clr-timeline-step-description.error-text')).toContainText('503');
    await expect(wizard.locator('app-configure-review')).toBeVisible();
    expect(messages).not.toContain('Finished');

    await page.route('https://randomuser.me/api', (route) => route.fulfill({json: {}}));
    await finish.click();
    await expect(finish).toHaveCount(0);
    expect(messages.filter((message) => message === 'Finished')).toHaveLength(1);
  });
});
