import {expect, Locator, Page, test} from '@playwright/test';

import {expectAccessible} from './support/accessibility';
import {demoLocales, dictionaryMessages} from './support/demo-locales';

const route = '/clr-lift/components/date-time-picker';
const wall = '2026-11-01T01:30';
const earlier = '2026-11-01T05:30:00.000Z';
const later = '2026-11-01T06:30:00.000Z';
const overlap = 'This time occurs twice. Choose an occurrence.';

test.use({timezoneId: 'America/New_York', locale: 'en-US'});

async function open(page: Page, theme = 'light') {
  await page.addInitScript(
    ({theme}) => {
      localStorage.setItem('demo-lang', 'en');
      localStorage.setItem('cds-theme', theme);
    },
    {theme},
  );
  await page.goto(route);
  await expect(page.getByTestId('date-time-blur').getByLabel('Run once', {exact: true})).toBeEnabled();
}

async function tabTo(page: Page, target: Locator, key: string) {
  // Some native editors include their internal segments and picker button in the Tab sequence.
  for (let tab = 0; tab < 10 && !(await target.evaluate((input) => input === document.activeElement)); tab++) {
    await page.keyboard.press(key);
  }
  await expect(target).toBeFocused();
}

async function enterPartialDraft(page: Page, editor: Locator, browserName: string) {
  if (browserName === 'webkit' && process.platform === 'linux') {
    // Linux WebKit in CI leaves the value unchanged on Backspace, even after
    // clicking the segment. Supply the partial-input state at the browser
    // boundary and let the real required constraint dispatch native invalid.
    await editor.evaluate((input: HTMLInputElement) => {
      input.focus();
      input.required = true;
      input.value = '';
      Object.defineProperty(input.validity, 'badInput', {get: () => input.value === ''});
      input.dispatchEvent(new Event('input', {bubbles: true}));
    });
  } else {
    await editor.click({position: {x: 12, y: 10}});
    await page.keyboard.press('Backspace');
  }
  await expect(editor).toHaveJSProperty('value', '');
  await expect(editor).toHaveAttribute('aria-invalid', 'true');
}

test('resolves local and UTC writes and keeps milliseconds @cross-browser-smoke', async ({page}) => {
  await open(page);
  const change = page.getByTestId('date-time-change');
  const utcEditor = change.getByLabel('Run once', {exact: true});
  await expect(utcEditor).toHaveValue('2026-12-15T19:30:42.123');
  await utcEditor.fill('2026-12-15T14:30');
  await expect(change.getByTestId('owner-value')).toContainText('2026-12-15T14:30:00.000Z');
  await expect(change.getByTestId('owner-value')).toContainText('"UTC"');

  const blur = page.getByTestId('date-time-blur');
  const localEditor = blur.getByLabel('Run once', {exact: true});
  await expect(localEditor).toHaveValue('2026-12-15T14:30:42.123');
  await localEditor.fill('2026-12-15T14:30');
  await blur.getByRole('button', {name: 'Submit', exact: true}).focus();
  await expect(blur.getByTestId('owner-value')).toContainText('2026-12-15T19:30:00.000Z');
  await expect(blur.getByTestId('owner-value')).toContainText('America/New_York');
  await blur.getByLabel('Interpretation').selectOption('UTC');
  await expect(localEditor).toHaveValue('2026-12-15T19:30');
  await expect(blur.getByTestId('owner-value')).toContainText('America/New_York');
});

test('guards submit against a gap or an unresolved overlap and recovers @cross-browser-smoke', async ({page}) => {
  await open(page);
  const submit = page.getByTestId('date-time-submit');
  const editor = submit.getByLabel('Run once', {exact: true});
  await editor.fill('2026-03-08T02:30');
  await expect(editor).toHaveValue('2026-03-08T02:30');
  await expect(editor).toHaveAttribute('aria-invalid', 'true');
  await expect(submit.getByText('This time does not exist in this time zone.', {exact: false})).toBeVisible();
  await expect(submit.getByRole('radio')).toHaveCount(0);
  await editor.press('Enter');
  await expect(submit.getByTestId('saved-value')).toBeEmpty();
  await editor.fill('2026-03-08T03:30');
  await submit.getByRole('button', {name: 'Submit', exact: true}).click();
  await expect(submit.getByTestId('saved-value')).toContainText('2026-03-08T07:30:00.000Z');
  await editor.fill(wall);
  await expect(editor).toBeFocused();
  await expect(editor).toHaveAccessibleDescription(/This time occurs twice/);
  const group = submit.getByRole('group', {name: overlap});
  await expect(group.getByRole('radio', {checked: false})).toHaveCount(2);
  await editor.press('Enter');
  await submit.getByRole('button', {name: 'Submit', exact: true}).click();
  await expect(submit.getByTestId('saved-value')).toBeEmpty();
  await group.getByRole('radio', {name: 'Later (UTC-05:00)'}).check();
  await expect(submit.getByTestId('owner-value')).toContainText('2026-03-08T07:30:00.000Z');
  await submit.getByRole('button', {name: 'Submit', exact: true}).click();
  await expect(submit.getByTestId('saved-value')).toContainText(later);
});

test('commits the visible blur edit on Enter and after a pointer occurrence choice @cross-browser-smoke', async ({
  page,
}) => {
  await open(page);
  const blur = page.getByTestId('date-time-blur');
  const editor = blur.getByLabel('Run once', {exact: true});
  const owner = blur.getByTestId('owner-value');
  const saved = blur.getByTestId('saved-value');

  await editor.fill('2026-12-15T10:30');
  await expect(owner).toContainText('2026-12-15T19:30:42.123Z');
  await expect(editor).toBeFocused();
  await editor.press('Enter');
  await expect(saved).toContainText('2026-12-15T15:30:00.000Z');

  await editor.fill(wall);
  await blur.getByText('Later (UTC-05:00)', {exact: true}).click();
  const radio = blur.getByRole('radio', {name: 'Later (UTC-05:00)'});
  await expect(radio).toBeFocused();
  await expect(radio).toBeChecked();
  await expect(owner).toContainText('2026-12-15T15:30:00.000Z');
  await blur.getByRole('button', {name: 'Submit', exact: true}).click();
  await expect(saved).toContainText(later);
});

test('uses native radio keyboard interaction and exact instant bounds @cross-browser-smoke', async ({
  page,
  browserName,
}) => {
  await open(page);
  const blur = page.getByTestId('date-time-blur');
  const editor = blur.getByLabel('Run once', {exact: true});
  await blur.getByLabel('Limit to one instant').selectOption(later);
  await editor.fill(wall);
  const first = blur.getByRole('radio', {name: 'Earlier (UTC-04:00)'});
  const second = blur.getByRole('radio', {name: 'Later (UTC-05:00)'});
  await expect(first).not.toBeChecked();
  await expect(second).not.toBeChecked();
  await expect(blur.getByText(/Earliest:.*GMT-05:00/)).toBeVisible();

  // macOS WebKit uses Option+Tab to include buttons and radio controls in the focus order.
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await tabTo(page, first, tab);
  await page.keyboard.press('Space');
  await expect(first).toBeChecked();
  await expect(blur.getByText('Choose a time at or after the earliest allowed time.')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(second).toBeFocused();
  await expect(second).toBeChecked();
  await expect(editor).not.toHaveAttribute('aria-invalid', 'true');
  await expect(blur.getByTestId('owner-value')).toContainText('2026-12-15T19:30:42.123Z');
  await page.keyboard.press(tab);
  await expect(blur.getByTestId('owner-value')).toContainText(later);

  await blur.getByLabel('Limit to one instant').selectOption(earlier);
  await expect(second).toBeChecked();
  await expect(blur.getByText('Choose a time at or before the latest allowed time.')).toBeVisible();
  await first.check();
  await expect(editor).not.toHaveAttribute('aria-invalid', 'true');
  await editor.fill('2026-11-01T01:45');
  await expect(blur.getByRole('radio', {checked: false})).toHaveCount(2);
  await blur.getByRole('button', {name: 'Clear', exact: true}).click();
  await expect(editor).toHaveValue('');
  await expect(blur.getByRole('radio')).toHaveCount(0);
  await editor.fill(wall);
  await blur.getByRole('button', {name: 'Disable field', exact: true}).click();
  await expect(editor).toBeDisabled();
  await expect(blur.getByRole('radio')).toHaveCount(0);
  await blur.getByRole('button', {name: 'Enable field', exact: true}).click();
  await editor.fill(wall);
  await expect(blur.getByRole('radio', {checked: false})).toHaveCount(2);
});

test('keeps a partial draft invalid and reveals the parse error on Enter @cross-browser-smoke', async ({
  page,
  browserName,
}) => {
  await open(page);
  const submit = page.getByTestId('date-time-submit');
  const editor = submit.getByLabel('Run once', {exact: true});
  const parseMessage = submit.getByText('Enter a complete, valid date and time.', {exact: true});
  await enterPartialDraft(page, editor, browserName);
  await expect(parseMessage).toHaveCount(0);
  await editor.press('Enter');
  await expect(parseMessage).toBeVisible();
  await expect(submit.getByTestId('saved-value')).toBeEmpty();
  await expect(submit.getByTestId('owner-value')).toContainText('2026-12-15T19:30:42.123Z');
  await editor.fill('2026-12-15T14:30');
  await expect(editor).not.toHaveAttribute('aria-invalid', 'true');
  await submit.getByRole('button', {name: 'Submit', exact: true}).click();
  await expect(submit.getByTestId('saved-value')).toContainText('2026-12-15T19:30:00.000Z');
});

test('shows localized parse feedback when native validation blocks requestSubmit @cross-browser-smoke', async ({
  page,
  browserName,
}) => {
  await open(page);
  await page.getByRole('button', {name: 'Select Language', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Français', exact: true}).click();
  const submit = page.getByTestId('date-time-submit');
  const editor = submit.getByLabel('Exécuter une fois', {exact: true});
  const parseMessage = submit.getByText('Saisissez une date et une heure complètes et valides.', {exact: true});
  await enterPartialDraft(page, editor, browserName);
  await expect(parseMessage).toHaveCount(0);

  const events = await editor.evaluate((element: HTMLInputElement) => {
    const form = element.form;
    if (!form) throw new Error('Expected the editor to belong to a form');
    form.noValidate = false;
    const events: string[] = [];
    form.addEventListener('invalid', () => events.push('invalid'), {capture: true, once: true});
    form.addEventListener('submit', () => events.push('submit'), {once: true});
    form.requestSubmit();
    return events;
  });
  expect(events).toEqual(['invalid']);
  await expect(parseMessage).toBeVisible();
  await expect(submit.getByTestId('saved-value')).toBeEmpty();
  await expect(submit.getByTestId('owner-value')).toContainText('2026-12-15T19:30:42.123Z');

  await editor.fill('2026-12-15T14:30');
  await editor.evaluate((element: HTMLInputElement) => element.form?.requestSubmit());
  await expect(submit.getByTestId('saved-value')).toContainText('2026-12-15T19:30:00.000Z');
  await expect(parseMessage).toHaveCount(0);
});

for (const theme of ['light', 'dark']) {
  test(`scans the active overlap and gap in ${theme} theme`, async ({page}, testInfo) => {
    await open(page, theme);
    await expect(page.locator('body')).toHaveAttribute('cds-theme', theme);
    const editor = page.getByTestId('date-time-blur').getByLabel('Run once', {exact: true});
    await editor.fill(wall);
    await expect(page.getByTestId('date-time-blur').getByRole('group', {name: overlap})).toBeVisible();
    await expectAccessible(page, testInfo, '[data-testid="date-time-blur"]');
    await editor.fill('2026-03-08T02:30');
    await expect(editor).toHaveAttribute('aria-invalid', 'true');
    await expectAccessible(page, testInfo, '[data-testid="date-time-blur"]');
  });
}

test('switches supported languages in a mounted overlap @locale-coverage', async ({page}) => {
  await open(page);
  const blur = page.getByTestId('date-time-blur');
  await blur.getByLabel('Run once', {exact: true}).fill(wall);
  await blur.getByRole('radio', {name: 'Later (UTC-05:00)'}).check();
  for (const {code, label} of demoLocales.filter(({code}) => code !== 'en')) {
    await page.locator('.language-trigger').click();
    await page.getByRole('menuitem', {name: label, exact: true}).click();
    const dictionary = dictionaryMessages(
      'libs/clr-lift/src/lib/components/date-time-picker/date-time-picker.l10n.ts',
      code,
    );
    await expect(blur.getByRole('group', {name: dictionary['overlap']})).toBeVisible();
    await expect(blur.getByRole('radio', {name: dictionary['later'].replace('{0}', '-05:00')})).toBeChecked();
    await expect(blur.locator('input[type="datetime-local"]')).toHaveValue(wall);
  }
});

test.describe('French browser in a half-hour overlap', () => {
  test.use({timezoneId: 'Australia/Lord_Howe', locale: 'fr-FR'});

  test('shows the actual offsets and reflows the native controls in RTL @cross-browser-smoke', async ({page}) => {
    await open(page);
    const submit = page.getByTestId('date-time-submit');
    const editor = submit.getByLabel('Run once', {exact: true});
    await editor.fill('2026-04-05T01:45');
    await page.setViewportSize({width: 390, height: 844});
    await submit.evaluate((section) => {
      section.setAttribute('dir', 'rtl');
      document.documentElement.style.fontSize = '160%';
    });
    const first = submit.getByRole('radio', {name: 'Earlier (UTC+11:00)'});
    const second = submit.getByRole('radio', {name: 'Later (UTC+10:30)'});
    await expect(first).toBeEnabled();
    await expect(second).toBeEnabled();
    await expect(editor).toHaveValue('2026-04-05T01:45');
    await first.check();
    await submit.getByRole('button', {name: 'Submit', exact: true}).click();
    await expect(submit.getByTestId('saved-value')).toContainText('2026-04-04T14:45:00.000Z');
    await second.check();
    await submit.getByRole('button', {name: 'Submit', exact: true}).click();
    await expect(submit.getByTestId('saved-value')).toContainText('2026-04-04T15:15:00.000Z');
    await expect(submit.getByTestId('saved-value')).toContainText('Australia/Lord_Howe');
  });
});
