import {expect, test} from '@playwright/test';

test('keeps words intact and wraps long URLs in a narrow alert', async ({page}) => {
  await page.goto('/clr-lift/components/alert');

  const alert = page.locator('cll-alert', {hasText: 'Persistent notice.'}).getByRole('alert');
  await expect(alert).toBeVisible();

  const layout = await alert.evaluate((message) => {
    // Each word fits within 14 characters, but the two words together do not.
    message.style.fontFamily = 'monospace';
    message.style.flex = '0 0 14ch';
    message.style.maxWidth = '14ch';
    const text = message.ownerDocument.createTextNode('Check connectivity');
    message.replaceChildren(text);

    const word = message.ownerDocument.createRange();
    word.setStart(text, 'Check '.length);
    word.setEnd(text, text.length);
    const wordLineCount = word.getClientRects().length;

    const link = message.ownerDocument.createElement('a');
    link.href = 'https://example.com/' + 'a'.repeat(80);
    link.textContent = link.href;
    message.replaceChildren(link);

    return {wordLineCount, urlOverflows: message.scrollWidth > message.clientWidth};
  });

  expect(layout).toEqual({wordLineCount: 1, urlOverflows: false});
});

test('shows three wrapping examples that fit within their demo alerts', async ({page}) => {
  await page.goto('/clr-lift/components/alert');

  const examples = page.getByRole('region', {name: 'Example 8: Text wrapping'}).getByRole('alert');
  await expect(examples).toHaveCount(3);

  const overflowingMessages = await examples.evaluateAll(
    (messages) => messages.filter((message) => message.scrollWidth > message.clientWidth).length,
  );
  expect(overflowingMessages).toBe(0);
});
