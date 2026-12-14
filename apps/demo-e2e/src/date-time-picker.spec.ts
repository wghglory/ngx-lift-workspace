import {expect, Locator, Page, test} from '@playwright/test';

import {expectAccessible} from './support/accessibility';
import {demoLocales, dictionaryMessages} from './support/demo-locales';

const route = '/clr-lift/components/date-time-picker';
const earlier = '2026-11-01T05:30:00.000Z';
const later = '2026-11-01T06:30:00.000Z';
const written = '2026-12-15T19:30:42.123Z';
const lowerError = 'Choose a time at or after the earliest allowed time.';
const upperError = 'Choose a time at or before the latest allowed time.';
const parseError = 'Enter a complete, valid date and time.';
const overlapError = 'This time occurs twice. Choose an occurrence.';
const adjustBounds =
  'No time can be entered within these limits even with seconds enabled. Adjust the limits to include an editable time.';
const enableSeconds =
  'No whole-minute time fits these limits. Enable seconds for this field to enter a time within the limits.';

test.use({timezoneId: 'America/New_York', locale: 'en-US'});

function demo(page: Page, example: 'change' | 'blur' | 'submit') {
  const section = page.getByTestId(`date-time-${example}`);
  const picker = section.getByRole('group', {name: 'Run once', exact: true});
  return {
    section,
    picker,
    date: picker.getByLabel('Date', {exact: true}),
    time: picker.getByLabel('Time', {exact: true}),
    owner: section.getByTestId('owner-value'),
    saved: section.getByTestId('saved-value'),
    save: section.getByRole('button', {name: 'Save', exact: true}),
    first: picker.getByRole('radio', {name: 'Earlier (UTC-04:00)'}),
    second: picker.getByRole('radio', {name: 'Later (UTC-05:00)'}),
    window: section.getByLabel('Scheduling window'),
  };
}

async function configureWindow(
  page: Page,
  bounds: {min: string; max: string},
  value?: {instant: string; timeZone: string} | null,
) {
  // The development demo supplies the real blur-mode form. Inject precise test bounds without adding a demo preset.
  await page.evaluate(
    ({bounds, value}) => {
      const element = document.querySelector('app-date-time-picker-demo');
      const {ng} = window as unknown as {
        ng: {
          getComponent(element: Element): {
            bounds: () => typeof bounds;
            runAt: {setValue(value: {instant: string; timeZone: string} | null): void};
          };
          applyChanges(component: object): void;
        };
      };
      if (!element || !ng) throw new Error('Expected the date-time demo in the development build');
      const component = ng.getComponent(element);
      component.bounds = () => bounds;
      if (value !== undefined) component.runAt.setValue(value);
      ng.applyChanges(component);
    },
    {bounds, value},
  );
}

async function open(page: Page, theme = 'light') {
  await page.addInitScript((theme) => {
    localStorage.setItem('demo-lang', 'en');
    localStorage.setItem('cds-theme', theme);
  }, theme);
  await page.goto(route);
  await expect(demo(page, 'blur').time).toBeEnabled();
}

async function enter(fields: ReturnType<typeof demo>, date: string, time: string) {
  await fields.date.fill(date);
  await fields.time.fill(time);
}

async function expectError(fields: ReturnType<typeof demo>, text: string) {
  const feedback = fields.picker.getByRole('status');
  await expect(feedback).toHaveText(text);
  await expect(feedback).toBeVisible();
  await expect(feedback.locator('cds-icon')).toBeVisible();
  const colors = await feedback.evaluate((node) => {
    const zoneHint = node.closest('fieldset')?.querySelector('[id$="-zone"]');
    return {error: getComputedStyle(node).color, hint: zoneHint ? getComputedStyle(zoneHint).color : undefined};
  });
  expect(colors.hint).toBeDefined();
  expect(colors.error).not.toBe(colors.hint);
  for (const field of [fields.date, fields.time]) {
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
}

async function expectValid(fields: ReturnType<typeof demo>) {
  await expect(fields.date).not.toHaveAttribute('aria-invalid');
  await expect(fields.time).not.toHaveAttribute('aria-invalid');
  await expect(fields.picker.getByRole('status')).toBeEmpty();
}

async function tabTo(page: Page, target: Locator, browserName: string) {
  // Browsers can include internal native segments and picker buttons in the tab order.
  const key = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  for (let tab = 0; tab < 12 && !(await target.evaluate((input) => input === document.activeElement)); tab++) {
    await page.keyboard.press(key);
  }
  await expect(target).toBeFocused();
}

test('shows localized output and preserves exact writes until a visible date or time edit @cross-browser-smoke', async ({
  page,
}) => {
  await open(page);
  const first = demo(page, 'change');
  const submit = demo(page, 'submit');
  await expect(first.date).toHaveValue('2026-12-15');
  await expect(first.time).toHaveValue('19:30');
  await expect(first.time).toHaveAttribute('step', '60');
  await expect(first.owner).toHaveText(/Dec 15, 2026.*7:30.*Coordinated Universal Time/);
  await expect(first.owner).toHaveAttribute('datetime', written);
  await expect(first.owner).toHaveAttribute('data-zone', 'UTC');
  await submit.save.click();
  await expect(submit.saved.locator('time')).toHaveAttribute('datetime', written);
  await expect(submit.saved.locator('time')).toHaveAttribute('data-zone', 'America/New_York');

  await first.section.getByRole('checkbox', {name: 'Show seconds'}).check();
  await expect(first.time).toHaveAttribute('step', '1');
  await expect(first.time).toHaveValue('19:30:42');
  await expect(first.owner).toHaveText(/7:30:42/);
  await expect(first.owner).toHaveAttribute('datetime', written);
  await first.section.getByRole('checkbox', {name: 'Show seconds'}).uncheck();
  await expect(first.time).toHaveValue('19:30');
  await expect(first.owner).toHaveText(/7:30\s*PM/);
  await expect(first.owner).toHaveAttribute('datetime', written);
  await first.section.getByRole('checkbox', {name: 'Show seconds'}).check();
  await expect(first.time).toHaveValue('19:30:42');
  await first.date.fill('2026-12-16');
  await expect(first.owner).toHaveAttribute('datetime', '2026-12-16T19:30:42.000Z');
  await first.time.fill('18:05:19');
  await expect(first.owner).toHaveAttribute('datetime', '2026-12-16T18:05:19.000Z');
  await first.section.getByRole('checkbox', {name: 'Show seconds'}).uncheck();
  await expect(first.time).toHaveValue('18:05');
  await expect(first.owner).toHaveAttribute('datetime', '2026-12-16T18:05:19.000Z');
  await first.time.fill('18:06');
  await expect(first.owner).toHaveAttribute('datetime', '2026-12-16T18:06:00.000Z');

  await submit.date.fill('2026-12-16');
  await expect(submit.owner).toHaveAttribute('datetime', written);
  await submit.save.click();
  await expect(submit.saved.locator('time')).toHaveAttribute('datetime', '2026-12-16T19:30:00.000Z');
});

test('keeps both native editors reachable and editable by pointer and arrow keys', async ({page}) => {
  await open(page);
  const {date, time, owner} = demo(page, 'change');
  await date.click({position: {x: 12, y: 10}});
  await expect(date).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(date).not.toHaveValue('2026-12-15');

  await time.click({position: {x: 12, y: 10}});
  await expect(time).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(time).not.toHaveValue('19:30');

  const wall = `${await date.inputValue()}T${await time.inputValue()}`;
  await expect(owner).toHaveAttribute('datetime', new Date(`${wall}Z`).toISOString());
});

test('guards Save and Enter against a gap or unresolved occurrence and recovers @cross-browser-smoke', async ({
  page,
}) => {
  await open(page);
  const fields = demo(page, 'submit');
  await enter(fields, '2026-03-08', '02:30');
  await expectError(fields, 'This time does not exist in this time zone. Choose a different time.');
  await expect(fields.picker.getByRole('radio')).toHaveCount(0);
  await fields.time.press('Enter');
  await expect(fields.saved).toBeEmpty();
  await fields.time.fill('03:30');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-03-08T07:30:00.000Z');

  await enter(fields, '2026-11-01', '01:30');
  await expectError(fields, overlapError);
  await expect(fields.picker.getByRole('radio', {checked: false})).toHaveCount(2);
  await fields.date.press('Enter');
  await expect(fields.saved.locator('time[datetime="2026-11-01T08:30:00.000Z"]')).toHaveCount(0);
  await fields.save.click();
  await expect(fields.saved).toBeEmpty();
  // The date edit buffered a valid intermediate value before the time became ambiguous.
  await expect(fields.owner).toHaveAttribute('datetime', '2026-11-01T08:30:00.000Z');
  await fields.second.check();
  await expect(fields.owner).toHaveAttribute('datetime', '2026-11-01T08:30:00.000Z');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', later);
});

test('keeps focus and commits a pointer occurrence choice when saving the blur form @cross-browser-smoke', async ({
  page,
}) => {
  await open(page);
  const fields = demo(page, 'blur');
  await expect(fields.first).toBeChecked();
  await expectValid(fields);
  await expect(fields.owner).toHaveAttribute('datetime', earlier);
  await expect(fields.owner).toHaveText(/Eastern Daylight Time/);
  await fields.date.click();
  await expect(fields.date).toBeFocused();
  await fields.time.fill('02:00');
  await expect(fields.owner).toHaveAttribute('datetime', earlier);
  await fields.time.press('Enter');
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T07:00:00.000Z');

  await fields.time.fill('01:30');
  await fields.picker.getByText('Later (UTC-05:00)', {exact: true}).click();
  await expect(fields.second).toBeChecked();
  await expect(fields.second).toBeFocused();
  await expect(fields.owner).toHaveAttribute('datetime', '2026-11-01T07:00:00.000Z');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', later);
  await expect(fields.saved).toHaveText(/Eastern Standard Time/);

  await fields.section.getByLabel('Interpretation').selectOption('UTC');
  await expect(fields.time).toHaveValue('06:30');
  await expect(fields.owner).toHaveAttribute('datetime', later);
  await expect(fields.owner).toHaveAttribute('data-zone', 'America/New_York');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('data-zone', 'America/New_York');
  await fields.time.fill('06:31');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T06:31:00.000Z');
  await expect(fields.saved.locator('time')).toHaveAttribute('data-zone', 'UTC');
});

test('validates live bounds and inclusive endpoints with keyboard recovery @cross-browser-smoke', async ({
  page,
  browserName,
}) => {
  await open(page);
  const fields = demo(page, 'blur');
  await fields.window.selectOption('later');
  await expectError(fields, lowerError);
  await expect(fields.first).toHaveAccessibleDescription(lowerError);
  await expect(fields.window.locator('option')).toHaveText(['Standard window', 'Later window', 'No bounds']);
  await expect(fields.picker.getByText(/Earliest:.*GMT-05:00/)).toBeVisible();
  await expect(fields.owner).toHaveAttribute('datetime', earlier);

  await fields.time.fill('01:00');
  await expect(fields.first).not.toBeChecked();
  await expect(fields.second).not.toBeChecked();
  await tabTo(page, fields.first, browserName);
  await page.keyboard.press('Space');
  await expect(fields.first).toBeChecked();
  await expectError(fields, lowerError);
  await page.keyboard.press('ArrowRight');
  await expect(fields.second).toBeFocused();
  await expect(fields.second).toBeChecked();
  await expectValid(fields);
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T06:00:00.000Z');

  await fields.time.fill('03:01');
  await expectError(fields, upperError);
  await fields.save.click();
  await expect(fields.saved).toBeEmpty();
  await fields.time.fill('03:00');
  await expectValid(fields);
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T08:00:00.000Z');
  await fields.window.selectOption('standard');
  await expectError(fields, upperError);
  await fields.window.selectOption('unrestricted');
  await expectValid(fields);

  await fields.time.fill('01:45');
  await expect(fields.picker.getByRole('radio', {checked: false})).toHaveCount(2);
  await fields.section.getByRole('button', {name: 'Disable field'}).click();
  await expect(fields.date).toBeDisabled();
  await expect(fields.time).toBeDisabled();
  await expect(fields.picker.getByRole('radio')).toHaveCount(0);
  await fields.section.getByRole('button', {name: 'Enable field'}).click();
  await expect(fields.time).toHaveValue('03:00');
});

test('reveals partial errors on Enter, clears the composite, and saves after rebuilding it @cross-browser-smoke', async ({
  page,
}) => {
  await open(page);
  const fields = demo(page, 'submit');
  await fields.time.fill('');
  await expect(fields.date).toHaveValue('2026-12-15');
  await expect(fields.time).not.toHaveAttribute('aria-invalid');
  await expect(fields.picker.getByRole('status')).toBeEmpty();
  await fields.time.press('Enter');
  await expectError(fields, parseError);
  await expect(fields.saved).toBeEmpty();
  await expect(fields.owner).toHaveAttribute('datetime', written);
  await fields.picker.getByRole('button', {name: 'Clear date and time'}).click();
  await expect(fields.date).toHaveValue('');
  await expect(fields.time).toHaveValue('');
  await expectValid(fields);
  await fields.save.click();
  await expect(fields.saved).toContainText('No date or time selected');

  await fields.date.fill('2026-12-16');
  await fields.time.focus();
  await expect(fields.date).not.toHaveAttribute('aria-invalid');
  await fields.save.click();
  await expectError(fields, parseError);
  await expect(fields.saved).toBeEmpty();
  await fields.time.fill('14:30');
  await expectValid(fields);
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-12-16T19:30:00.000Z');
});

test('reveals localized feedback when native validation blocks requestSubmit @cross-browser-smoke', async ({page}) => {
  await open(page);
  await page.getByRole('button', {name: 'Select Language', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Français', exact: true}).click();
  const section = page.getByTestId('date-time-submit');
  const time = section.getByLabel('Heure', {exact: true});
  await time.fill('');
  await expect(time).not.toHaveAttribute('aria-invalid');
  const events = await time.evaluate((element: HTMLInputElement) => {
    const form = element.form;
    if (!form) throw new Error('Expected the editor to belong to a form');
    element.required = true;
    form.noValidate = false;
    const events: string[] = [];
    form.addEventListener('invalid', () => events.push('invalid'), {capture: true, once: true});
    form.addEventListener('submit', () => events.push('submit'), {once: true});
    form.requestSubmit();
    return events;
  });
  expect(events).toEqual(['invalid']);
  await expect(time).toHaveAccessibleDescription(/Saisissez une date et une heure complètes et valides/);
  await expect(section.getByTestId('saved-value')).toBeEmpty();
  await time.fill('14:30');
  await time.evaluate((element: HTMLInputElement) => element.form?.requestSubmit());
  await expect(section.getByTestId('saved-value').locator('time')).toHaveAttribute(
    'datetime',
    '2026-12-15T19:30:00.000Z',
  );
});

for (const theme of ['light', 'dark']) {
  test(`scans an overlap and gap in ${theme} theme`, async ({page}, testInfo) => {
    await open(page, theme);
    await expect(page.locator('body')).toHaveAttribute('cds-theme', theme);
    const fields = demo(page, 'submit');
    await expect(fields.time).toHaveCSS('color-scheme', theme);
    await enter(fields, '2026-11-01', '01:30');
    await expectError(fields, overlapError);
    await expectAccessible(page, testInfo, '[data-testid="date-time-submit"]');
    await enter(fields, '2026-03-08', '02:30');
    await expect(fields.time).toHaveAttribute('aria-invalid', 'true');
    await expectAccessible(page, testInfo, '[data-testid="date-time-submit"]');
  });
}

test('switches supported languages in a mounted overlap @locale-coverage', async ({page}) => {
  await open(page);
  const {section} = demo(page, 'blur');
  for (const {code, label} of demoLocales.filter(({code}) => code !== 'en')) {
    await page.locator('.language-trigger').click();
    await page.getByRole('menuitem', {name: label, exact: true}).click();
    const dictionary = dictionaryMessages(
      'libs/clr-lift/src/lib/components/date-time-picker/date-time-picker.l10n.ts',
      code,
    );
    await expect(section.getByRole('group', {name: dictionary['occurrences']})).toBeVisible();
    await expect(section.getByRole('radio', {name: dictionary['earlier'].replace('{0}', '-04:00')})).toBeChecked();
    await expect(section.getByLabel(dictionary['date'], {exact: true})).toHaveValue('2026-11-01');
    await expect(section.getByLabel(dictionary['time'], {exact: true})).toHaveValue('01:30');
    await expect(section.getByRole('button', {name: dictionary['clear'], exact: true})).toBeVisible();
  }
});

test('keeps the French heading and clear action in view at narrow RTL widths', async ({page}) => {
  await open(page);
  await page.getByRole('button', {name: 'Select Language', exact: true}).click();
  await page.getByRole('menuitem', {name: 'Français', exact: true}).click();
  const section = page.getByTestId('date-time-change');
  await expect(section.getByLabel('Heure', {exact: true})).toHaveValue('19:30');
  await page.setViewportSize({width: 390, height: 844});
  await section.evaluate((element) => {
    element.setAttribute('dir', 'rtl');
    document.documentElement.style.fontSize = '160%';
  });

  const layout = await section.evaluate((element) => {
    const picker = element.querySelector('cll-datetime-picker');
    const title = element.querySelector('h3')?.getBoundingClientRect();
    const layoutButtons = element.querySelector('.layout-toggle-group')?.getBoundingClientRect();
    if (!picker || !title || !layoutButtons) throw new Error('Expected the picker and playground header');
    return {
      pickerFits: picker.scrollWidth <= picker.clientWidth,
      headerFits: title.left >= layoutButtons.right,
    };
  });
  expect(layout).toEqual({pickerFits: true, headerFits: true});
  await section.getByRole('button', {name: 'Effacer la date et l’heure'}).click();
  await expect(section.getByLabel('Date', {exact: true})).toHaveValue('');
  await expect(section.getByLabel('Heure', {exact: true})).toHaveValue('');
});

test.describe('French browser in a half-hour overlap', () => {
  test.use({timezoneId: 'Australia/Lord_Howe', locale: 'fr-FR'});

  test('keeps half-hour offsets usable in RTL at narrow widths @cross-browser-smoke', async ({page}) => {
    await open(page);
    const fields = demo(page, 'submit');
    await enter(fields, '2026-04-05', '01:45');
    await page.setViewportSize({width: 390, height: 844});
    await fields.section.evaluate((section) => {
      section.setAttribute('dir', 'rtl');
      document.documentElement.style.fontSize = '160%';
    });
    const first = fields.picker.getByRole('radio', {name: 'Earlier (UTC+11:00)'});
    const second = fields.picker.getByRole('radio', {name: 'Later (UTC+10:30)'});
    await expect(fields.time).toHaveValue('01:45');
    await first.check();
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-04-04T14:45:00.000Z');
    await second.check();
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-04-04T15:15:00.000Z');
    await expect(fields.saved.locator('time')).toHaveAttribute('data-zone', 'Australia/Lord_Howe');
  });
});

test.describe('Shanghai browser', () => {
  test.use({timezoneId: 'Asia/Shanghai', locale: 'zh-CN'});

  test('retains the browser calendar day and recovers after choosing a different day @cross-browser-smoke', async ({
    page,
  }) => {
    await open(page);
    const fields = demo(page, 'blur');
    await expect(fields.date).toHaveValue('2026-11-01');
    await expect(fields.time).toHaveValue('13:30');
    await expect(fields.picker.getByText(/Time zone: China/)).toBeVisible();
    await fields.date.fill('2026-10-31');
    await expectError(fields, lowerError);
    await fields.date.fill('2026-11-01');
    await fields.time.fill('15:01');
    await expectError(fields, upperError);
    await fields.time.fill('15:00');
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T07:00:00.000Z');
    await expect(fields.saved.locator('time')).toHaveAttribute('data-zone', 'Asia/Shanghai');
  });

  test('explains an impossible window and keeps an unchanged exact value savable @cross-browser-smoke', async ({
    page,
  }) => {
    await open(page);
    const fields = demo(page, 'blur');
    const exact = {instant: '2026-11-01T05:30:20.456Z', timeZone: 'Asia/Shanghai'};
    const min = '2026-11-01T05:30:20.100Z';
    await configureWindow(page, {min, max: '2026-11-01T05:30:20.900Z'}, exact);

    await expect(fields.time).toHaveValue('13:30');
    await expectValid(fields);
    await expect(fields.time).toHaveAccessibleDescription(/Adjust the limits to include an editable time/);
    await expect(fields.picker.getByText(adjustBounds, {exact: true})).toBeVisible();
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', exact.instant);

    await fields.time.fill('13:29');
    await fields.time.fill('13:30');
    await expectError(fields, adjustBounds);
    await fields.time.fill('13:31');
    await expectError(fields, adjustBounds);
    await fields.time.press('Enter');
    await expect(fields.saved).toBeEmpty();

    const seconds = fields.section.getByRole('checkbox', {name: 'Show seconds'});
    await seconds.check();
    await expect(fields.time).toHaveAttribute('step', '1');
    await fields.time.fill('13:30:20');
    await expectError(fields, adjustBounds);
    await fields.save.click();
    await expect(fields.saved).toBeEmpty();

    await configureWindow(page, {min, max: '2026-11-01T05:30:21.000Z'}, exact);
    await seconds.uncheck();
    await expect(fields.time).toHaveValue('13:30');
    await expectValid(fields);
    await expect(fields.date).toHaveAccessibleDescription(/Enable seconds for this field/);
    await expect(fields.picker.getByText(enableSeconds, {exact: true})).toBeVisible();
    await fields.time.fill('13:31');
    await expectError(fields, enableSeconds);
    await seconds.check();
    await expect(fields.time).toHaveAttribute('step', '1');
    await fields.time.fill('13:30:21');
    await expectValid(fields);
    await expect(fields.picker.getByText(enableSeconds, {exact: true})).toHaveCount(0);
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T05:30:21.000Z');

    await seconds.uncheck();
    await expect(fields.picker.getByText(enableSeconds, {exact: true})).toBeVisible();
    await configureWindow(page, {min, max: '2026-11-01T05:31:00.000Z'});
    await expect(fields.picker.getByText(enableSeconds, {exact: true})).toHaveCount(0);
    await fields.date.fill('2026-10-31');
    await expectError(fields, lowerError);
    await enter(fields, '2026-11-01', '13:31');
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', '2026-11-01T05:31:00.000Z');
  });

  test('guides recovery at the upper representable boundary @cross-browser-smoke', async ({page}) => {
    await open(page);
    const fields = demo(page, 'blur');
    const latest = '+275760-09-13T00:00:00.000Z';
    const bound = {min: latest, max: latest};
    await configureWindow(page, bound, {instant: latest, timeZone: 'Asia/Shanghai'});
    await expectError(fields, parseError);
    await expect(fields.time).toHaveAccessibleDescription(/Adjust the limits to include an editable time/);
    await fields.save.click();
    await expect(fields.saved).toBeEmpty();

    await configureWindow(page, bound, null);
    await expectValid(fields);
    await expect(fields.picker.getByText(adjustBounds, {exact: true})).toBeVisible();
    await enter(fields, '275760-09-13', '08:00');
    await fields.time.press('Enter');
    await expectError(fields, parseError);
    await expect(fields.saved).toBeEmpty();

    await fields.section.getByRole('checkbox', {name: 'Show seconds'}).check();
    await expect(fields.time).toHaveAttribute('step', '1');
    await expect(fields.picker.getByText(adjustBounds, {exact: true})).toBeVisible();
    await enter(fields, '275760-09-13', '08:00:00');
    await fields.save.click();
    await expectError(fields, parseError);
    await expect(fields.saved).toBeEmpty();
    await fields.time.fill('00:00');
    await expectError(fields, adjustBounds);

    const lastLocalMinute = '+275760-09-12T16:00:00.000Z';
    await configureWindow(page, {min: lastLocalMinute, max: lastLocalMinute});
    await expect(fields.picker.getByText(adjustBounds, {exact: true})).toHaveCount(0);
    await expectValid(fields);
    await fields.save.click();
    await expect(fields.saved.locator('time')).toHaveAttribute('datetime', lastLocalMinute);
  });
});

test('checks precision across a DST gap boundary and both overlap occurrences @cross-browser-smoke', async ({page}) => {
  await open(page);
  const fields = demo(page, 'blur');
  const beforeGap = '2026-03-08T06:59:59.100Z';
  const firstAfterGap = '2026-03-08T07:00:00.000Z';
  await configureWindow(
    page,
    {min: beforeGap, max: '2026-03-08T06:59:59.999Z'},
    {
      instant: '2026-03-08T06:59:59.456Z',
      timeZone: 'America/New_York',
    },
  );
  await expect(fields.picker.getByText(adjustBounds, {exact: true})).toBeVisible();
  await configureWindow(page, {min: beforeGap, max: firstAfterGap});
  await expect(fields.picker.getByText(adjustBounds, {exact: true})).toHaveCount(0);
  await fields.time.fill('02:30');
  await expectError(fields, 'This time does not exist in this time zone. Choose a different time.');
  await fields.save.click();
  await expect(fields.saved).toBeEmpty();
  await fields.time.fill('03:00');
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', firstAfterGap);

  await configureWindow(page, {min: earlier, max: earlier}, {instant: earlier, timeZone: 'America/New_York'});
  await expect(fields.first).toBeChecked();
  await expectValid(fields);
  await fields.second.check();
  await expectError(fields, upperError);
  await configureWindow(page, {min: later, max: later});
  await expectValid(fields);
  await fields.save.click();
  await expect(fields.saved.locator('time')).toHaveAttribute('datetime', later);
  await fields.first.check();
  await expectError(fields, lowerError);
  await expect(fields.picker.getByText(adjustBounds, {exact: true})).toHaveCount(0);
});
