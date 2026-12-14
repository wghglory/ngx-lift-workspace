import {Component, signal} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValueChangeEvent,
} from '@angular/forms';
import {toSignalForm} from 'ngx-lift';
import {Subject} from 'rxjs';
import {vi} from 'vitest';

import {ClrLiftI18nService} from '../../services/clr-lift-i18n.service';
import {DateTimePickerComponent} from './date-time-picker.component';

const saved = {instant: '2026-12-15T19:30:42.123Z', timeZone: 'Asia/Shanghai'};
const earlier = {instant: '2026-11-01T05:30:00.000Z', timeZone: 'America/New_York'};
const later = {instant: '2026-11-01T06:30:00.000Z', timeZone: 'America/New_York'};

@Component({
  imports: [DateTimePickerComponent, ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="save()">
      <cll-datetime-picker
        label="Run once"
        formControlName="runAt"
        [min]="min()"
        [max]="max()"
        [timeZone]="zone()"
        [readonly]="readonly()"
        [showSeconds]="showSeconds()"
      />
      <button type="submit">Save</button>
    </form>
  `,
})
class ReactiveHost {
  static updateOn: 'change' | 'blur' | 'submit' = 'change';
  readonly zone = signal<'local' | 'UTC'>('local');
  readonly min = signal<string | undefined>(undefined);
  readonly max = signal<string | undefined>(undefined);
  readonly readonly = signal(false);
  readonly showSeconds = signal(false);
  readonly control = new FormControl<typeof saved | null>(saved, {updateOn: ReactiveHost.updateOn});
  readonly form = new FormGroup({runAt: this.control});
  readonly sf = toSignalForm(this.form);
  readonly saves: (typeof saved | null | undefined)[] = [];

  save(): void {
    if (this.form.valid) this.saves.push(this.sf.submitValue().runAt);
  }
}

@Component({
  imports: [DateTimePickerComponent, FormsModule],
  template: `<cll-datetime-picker label="When" timeZone="UTC" [(ngModel)]="value" />`,
})
class ModelHost {
  value: typeof saved | null = saved;
}

describe('DateTimePickerComponent', () => {
  let fixture: ComponentFixture<ReactiveHost>;
  let host: ReactiveHost;
  let editor: HTMLInputElement;
  let dateEditor: HTMLInputElement;
  let browserZone: string;

  beforeEach(() => {
    // Default Intl formatting resolves the simulated browser zone. Explicit zones still use real Intl.
    const format = Intl.DateTimeFormat;
    browserZone = 'America/New_York';
    vi.spyOn(Intl, 'DateTimeFormat').mockImplementation(function (locale, options) {
      return format(locale, {timeZone: browserZone, ...options});
    });
  });

  afterEach(() => vi.restoreAllMocks());

  async function mount(updateOn: typeof ReactiveHost.updateOn = 'change') {
    ReactiveHost.updateOn = updateOn;
    fixture = TestBed.createComponent(ReactiveHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    editor = fixture.nativeElement.querySelector('input[type="time"]');
    dateEditor = fixture.nativeElement.querySelector('input[type="date"]');
  }

  function edit(value: string) {
    const [date = '', time = ''] = value.split('T');
    dateEditor.value = date;
    editor.value = time;
    editor.dispatchEvent(new Event('input', {bubbles: true}));
    fixture.detectChanges();
  }

  function wall(): string {
    return [dateEditor.value, editor.value].filter(Boolean).join('T');
  }

  it('explains a subsecond Shanghai window while retaining exact untouched saves and directional errors', async () => {
    browserZone = 'Asia/Shanghai';
    await mount('submit');
    const exact = {...saved, instant: '2026-11-01T05:30:20.456Z'};
    const min = '2026-11-01T05:30:20.100Z';
    const max = '2026-11-01T05:30:20.900Z';
    const guidance = 'No time can be entered within these limits even with seconds enabled.';
    host.min.set(min);
    host.max.set(max);
    host.control.setValue(exact);
    fixture.detectChanges();

    const changes = vi.fn();
    host.control.valueChanges.subscribe(changes);
    expect(wall()).toBe('2026-11-01T13:30');
    expect(host.control.status).toBe('VALID');
    expect(editor.getAttribute('aria-invalid')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain(guidance);
    submit();
    expect(host.saves).toEqual([exact]);
    expect(changes).not.toHaveBeenCalled();

    edit('2026-11-01T13:29');
    edit('2026-11-01T13:30');
    expect(host.control.errors).toEqual({min: {min, actual: '2026-11-01T05:30:00.000Z'}});
    expect(editor.getAttribute('aria-invalid')).toBe('true');
    edit('2026-11-01T13:31');
    expect(host.control.errors).toEqual({max: {max, actual: '2026-11-01T05:31:00.000Z'}});
    submit();
    expect(host.saves).toEqual([exact]);

    host.showSeconds.set(true);
    fixture.detectChanges();
    edit('2026-11-01T13:30:20');
    expect(host.control.errors).toEqual({min: {min, actual: '2026-11-01T05:30:20.000Z'}});
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain(guidance);
    submit();
    expect(host.saves).toEqual([exact]);
  });

  it('explains when enabling seconds helps and updates the guidance with live bounds', async () => {
    browserZone = 'Asia/Shanghai';
    await mount();
    const exact = {...saved, instant: '2026-11-01T05:30:20.456Z'};
    host.min.set('2026-11-01T05:30:20.100Z');
    host.max.set('2026-11-01T05:30:21.000Z');
    host.control.setValue(exact);
    fixture.detectChanges();
    const changes = vi.fn();
    host.control.valueChanges.subscribe(changes);
    const notice = fixture.nativeElement.querySelector('[id$="-precision"]') as HTMLElement;
    expect(notice.textContent).toContain('Enable seconds for this field');
    expect(editor.getAttribute('aria-describedby')?.split(' ')).toContain(notice.id);

    host.showSeconds.set(true);
    fixture.detectChanges();
    expect(notice.textContent.trim()).toBe('');
    expect(host.control.value).toBe(exact);
    expect(changes).not.toHaveBeenCalled();
    edit('2026-11-01T13:30:21');
    expect(host.control.valid).toBe(true);
    expect(host.control.value?.instant).toBe('2026-11-01T05:30:21.000Z');

    host.showSeconds.set(false);
    fixture.detectChanges();
    expect(notice.textContent).toContain('Enable seconds for this field');
    host.max.set('2026-11-01T05:31:00.000Z');
    fixture.detectChanges();
    expect(notice.textContent.trim()).toBe('');
    edit('2026-10-31T13:31');
    expect(fixture.nativeElement.querySelector('[role="status"]').textContent).toContain('earliest allowed time');
    expect(notice.textContent.trim()).toBe('');
  });

  function submit() {
    (editor.form as HTMLFormElement).dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}));
    fixture.detectChanges();
  }

  function radios(): HTMLInputElement[] {
    return [...fixture.nativeElement.querySelectorAll('input[type="radio"]')];
  }

  function focusOut(next?: HTMLElement | null) {
    editor.dispatchEvent(new FocusEvent('focusout', {bubbles: true, relatedTarget: next}));
    fixture.detectChanges();
  }

  it('projects a precise owner value, reprojects on zone changes without emitting and commits in the active zone', async () => {
    await mount();
    expect(wall()).toBe('2026-12-15T14:30');
    submit();
    expect(host.saves).toEqual([saved]);
    const changes = vi.fn();
    host.control.valueChanges.subscribe(changes);
    host.zone.set('UTC');
    fixture.detectChanges();
    expect(wall()).toBe('2026-12-15T19:30');
    expect(changes).not.toHaveBeenCalled();
    expect(host.control.value).toBe(saved);
    edit('2026-12-16T19:30');
    expect(changes).toHaveBeenCalledExactlyOnceWith({instant: '2026-12-16T19:30:00.000Z', timeZone: 'UTC'});
    edit('');
    expect(host.control.value).toBeNull();
  });

  it('shows seconds on request, keeps exact written overlap precision and clears hidden fractions on edits', async () => {
    await mount();
    const precise = {...earlier, instant: '2026-11-01T05:30:42.123Z'};
    host.control.setValue(precise);
    fixture.detectChanges();
    expect(wall()).toBe('2026-11-01T01:30');
    expect(radios()[0].checked).toBe(true);
    const changes = vi.fn();
    host.control.valueChanges.subscribe(changes);
    host.showSeconds.set(true);
    fixture.detectChanges();
    expect(wall()).toBe('2026-11-01T01:30:42');
    expect(changes).not.toHaveBeenCalled();
    expect(host.control.value).toBe(precise);

    radios()[1].click();
    fixture.detectChanges();
    expect(host.control.value).toEqual({...later, instant: '2026-11-01T06:30:42.123Z'});
    edit('2026-11-02T01:30:42');
    expect(host.control.value).toEqual({...later, instant: '2026-11-02T06:30:42.000Z'});
    edit('2026-11-02T01:30:18');
    expect(host.control.value).toEqual({...later, instant: '2026-11-02T06:30:18.000Z'});
  });

  it('blocks stale submission in a gap and recovers after correction', async () => {
    await mount();
    edit('2026-03-08T02:30');
    expect(wall()).toBe('2026-03-08T02:30');
    expect(host.control.errors).toEqual({dst: {kind: 'gap'}});
    expect(radios()).toHaveLength(0);
    submit();
    expect(host.saves).toEqual([]);
    edit('2026-03-08T03:30');
    submit();
    expect(host.saves).toEqual([{instant: '2026-03-08T07:30:00.000Z', timeZone: 'America/New_York'}]);
  });

  it('revalidates the control and parent after discarding a gap without emitting the prior value', async () => {
    await mount();
    edit('2026-03-08T02:30');
    expect(host.control.errors).toEqual({dst: {kind: 'gap'}});
    expect(host.form.invalid).toBe(true);
    expect(host.sf.invalid()).toBe(true);
    expect(host.sf.fields.runAt.errors()).toEqual({dst: {kind: 'gap'}});
    const changes = vi.fn();
    const formChanges = vi.fn();
    host.control.valueChanges.subscribe(changes);
    host.form.valueChanges.subscribe(formChanges);

    host.zone.set('UTC');
    fixture.detectChanges();
    expect(host.control.value).toBe(saved);
    expect(host.control.valid).toBe(true);
    expect(host.form.valid).toBe(true);
    expect(host.sf.valid()).toBe(true);
    expect(host.sf.fields.runAt.errors()).toBeNull();
    expect(wall()).toBe('2026-12-15T19:30');
    expect(changes).not.toHaveBeenCalled();
    expect(formChanges).not.toHaveBeenCalled();
  });

  it('reports an unrepresentable local projection through the facade without emitting a value event', async () => {
    await mount();
    host.zone.set('UTC');
    fixture.detectChanges();
    const value = {instant: '0001-01-01T00:00:00.000Z', timeZone: 'UTC'};
    host.control.setValue(value);
    fixture.detectChanges();
    expect(host.sf.valid()).toBe(true);
    expect(wall()).toBe('0001-01-01T00:00');
    const changes = vi.fn();
    const formChanges = vi.fn();
    host.control.valueChanges.subscribe(changes);
    host.form.valueChanges.subscribe(formChanges);

    host.zone.set('local');
    fixture.detectChanges();
    expect(wall()).toBe('');
    expect(editor.getAttribute('aria-invalid')).toBe('true');
    expect(host.control.errors).toEqual({parse: true});
    expect(host.form.invalid).toBe(true);
    expect(host.sf.invalid()).toBe(true);
    expect(host.sf.fields.runAt.errors()).toEqual({parse: true});
    expect(host.sf.fields.runAt.value()).toEqual(value);
    expect(changes).not.toHaveBeenCalled();
    expect(formChanges).not.toHaveBeenCalled();
  });

  describe.each(['control', 'form'] as const)('with a caller async validator on the %s', (target) => {
    it.each([null, {unavailable: true}])(
      'publishes the reprojection outcome %j without value events',
      async (error) => {
        await mount();
        edit('2026-03-08T02:30');
        const result = new Subject<ValidationErrors | null>();
        host[target].setAsyncValidators(() => result);
        const statuses = [vi.fn(), vi.fn()];
        const values = vi.fn();
        const controls: AbstractControl[] = [host.control, host.form];
        controls.forEach((control, index) => {
          control.statusChanges.subscribe(statuses[index]);
          control.valueChanges.subscribe(values);
          control.events.subscribe((event) => {
            if (event instanceof ValueChangeEvent) values(event);
          });
        });

        host.zone.set('UTC');
        fixture.detectChanges();
        expect(host.sf.pending()).toBe(true);
        expect(host.sf.fields.runAt.pending()).toBe(target === 'control');
        expect(statuses[1]).toHaveBeenLastCalledWith('PENDING');

        result.next(error);
        result.complete();
        await fixture.whenStable();
        fixture.detectChanges();

        const status = error ? 'INVALID' : 'VALID';
        const childStatus = target === 'control' ? status : 'VALID';
        expect(host.control.status).toBe(childStatus);
        expect(host.form.status).toBe(status);
        expect(host.sf.status()).toBe(status);
        expect(host.sf.fields.runAt.status()).toBe(childStatus);
        expect(host.sf.fields.runAt.errors()).toEqual(target === 'control' ? error : null);
        expect(host.form.errors).toEqual(target === 'form' ? error : null);
        expect(statuses[0]).toHaveBeenLastCalledWith(childStatus);
        expect(statuses[1]).toHaveBeenLastCalledWith(status);
        expect(statuses[1].mock.calls).toEqual([['PENDING'], [status]]);
        expect(host.control.value).toBe(saved);
        expect(host.sf.submitValue().runAt).toBe(saved);
        expect(values).not.toHaveBeenCalled();
      },
    );

    it('disregards validation from an earlier projection and releases observation on destroy', async () => {
      await mount();
      edit('2026-03-08T02:30');
      const validate = vi.fn(() => new Subject<ValidationErrors | null>());
      host[target].setAsyncValidators(validate);

      host.zone.set('UTC');
      fixture.detectChanges();
      const first = validate.mock.results[0].value;
      expect(first.observed).toBe(true);

      host.zone.set('local');
      fixture.detectChanges();
      edit('2026-03-08T02:30');
      host.zone.set('UTC');
      fixture.detectChanges();
      const second = validate.mock.results[1].value;
      expect(first.observed).toBe(false);
      expect(second.observed).toBe(true);
      first.next({stale: true});
      first.complete();
      expect(host.form.pending).toBe(true);
      expect(host.form.errors).toBeNull();

      const status = vi.fn();
      host.form.statusChanges.subscribe(status);
      fixture.destroy();
      status.mockClear();
      second.next({destroyed: true});
      second.complete();
      expect(status).not.toHaveBeenCalled();
    });
  });

  it('keeps the parent pending until its own async validator finishes', async () => {
    await mount();
    edit('2026-03-08T02:30');
    const fieldResult = new Subject<ValidationErrors | null>();
    const groupResult = new Subject<ValidationErrors | null>();
    host.control.setAsyncValidators(() => fieldResult);
    host.form.setAsyncValidators(() => groupResult);

    host.zone.set('UTC');
    fixture.detectChanges();
    expect(host.sf.pending()).toBe(true);
    expect(host.sf.fields.runAt.pending()).toBe(true);
    fieldResult.next(null);
    fieldResult.complete();
    fixture.detectChanges();
    expect(host.sf.fields.runAt.valid()).toBe(true);
    expect(host.sf.pending()).toBe(true);

    groupResult.next({unavailable: true});
    groupResult.complete();
    fixture.detectChanges();
    expect(host.sf.invalid()).toBe(true);
    expect(host.sf.fields.runAt.valid()).toBe(true);
  });

  it('checks actual overlap instants and revalidates both inclusive bounds', async () => {
    await mount();
    host.min.set(later.instant);
    host.max.set(later.instant);
    fixture.detectChanges();
    edit('2026-11-01T01:30');
    expect(host.control.errors).toEqual({dst: {kind: 'overlap'}});
    expect(radios().map((radio) => radio.checked)).toEqual([false, false]);
    radios()[0].click();
    fixture.detectChanges();
    expect(host.control.value).toEqual(earlier);
    expect(host.control.errors).toEqual({min: {min: later.instant, actual: earlier.instant}});
    radios()[1].click();
    fixture.detectChanges();
    expect(host.control.value).toEqual(later);
    expect(host.control.valid).toBe(true);
    host.min.set(earlier.instant);
    host.max.set(earlier.instant);
    fixture.detectChanges();
    expect(radios()[1].checked).toBe(true);
    expect(host.control.errors).toEqual({max: {max: earlier.instant, actual: later.instant}});
    radios()[0].click();
    fixture.detectChanges();
    expect(host.control.valid).toBe(true);
    host.min.set(later.instant);
    fixture.detectChanges();
    expect(host.control.errors).toEqual({dateTimeConfig: true});
  });

  it('selects occurrences on writes and discards unresolved edits on lock, clear, and reset', async () => {
    await mount();
    for (const [index, value] of [earlier, later].entries()) {
      host.control.setValue(value);
      fixture.detectChanges();
      expect(radios()[index].checked).toBe(true);
    }
    edit('2026-11-01T01:45');
    expect(radios().some((radio) => radio.checked)).toBe(false);
    host.readonly.set(true);
    fixture.detectChanges();
    expect(radios()[1].checked).toBe(true);
    expect(radios()[1].matches(':disabled')).toBe(true);
    host.readonly.set(false);
    fixture.detectChanges();
    edit('2026-11-01T01:45');
    host.control.disable();
    fixture.detectChanges();
    expect(editor.disabled).toBe(true);
    expect(radios()[1].checked).toBe(true);
    host.control.enable();
    fixture.detectChanges();
    edit('2026-11-01T01:45');
    edit('');
    expect(host.control.value).toBeNull();
    expect(radios()).toHaveLength(0);
    edit('2026-11-01T01:45');
    host.form.reset();
    fixture.detectChanges();
    expect(wall()).toBe('');
    expect(radios()).toHaveLength(0);
    expect(host.control.valid).toBe(true);
  });

  it('keeps blur edits buffered within the composite and reprojects the buffered value after a mode switch', async () => {
    await mount('blur');
    edit('2026-11-01T01:30');
    focusOut(radios()[1]);
    radios()[1].click();
    fixture.detectChanges();
    expect(host.control.value).toBe(saved);
    expect(host.control.untouched).toBe(true);
    host.zone.set('UTC');
    fixture.detectChanges();
    expect(wall()).toBe('2026-11-01T06:30');
    expect(host.control.value).toBe(saved);
    focusOut(editor.form?.querySelector('button[type="submit"]'));
    expect(host.control.touched).toBe(true);
    expect(host.control.value).toEqual(later);
  });

  it('revalidates a native partial edit without an input event before submit and recovers on clear', async () => {
    await mount('submit');
    edit('2026-11-01T01:30');
    submit();
    expect(host.saves).toEqual([]);
    radios()[1].click();
    expect(host.control.value).toBe(saved);
    submit();
    expect(host.saves).toEqual([later]);

    const readValidity = vi.spyOn(editor, 'validity', 'get');
    readValidity.mockReturnValue({badInput: true} as ValidityState);
    editor.value = '';
    submit();
    expect(host.saves).toEqual([later]);
    expect(host.control.errors).toEqual({parse: true});
    expect(fixture.nativeElement.textContent).toContain('Enter a complete, valid date and time.');
    readValidity.mockRestore();
    edit('');
    expect(host.control.value).toEqual(later);
    submit();
    expect(host.saves).toEqual([later, null]);
  });

  it('relables a mounted occurrence without changing selection or focus', async () => {
    await mount();
    host.control.setValue(later);
    fixture.detectChanges();
    const selected = radios()[1];
    selected.focus();
    TestBed.inject(ClrLiftI18nService).setLanguage('fr');
    fixture.detectChanges();
    expect(selected.labels?.[0].textContent).toContain('Deuxième occurrence');
    expect(selected.checked).toBe(true);
    expect(document.activeElement).toBe(selected);
  });

  it('works with ngModel, keeps an exact write and normalizes a minute edit', async () => {
    const modelFixture = TestBed.createComponent(ModelHost);
    modelFixture.detectChanges();
    await modelFixture.whenStable();
    const field = modelFixture.nativeElement.querySelector('input[type="time"]') as HTMLInputElement;
    expect(field.value).toBe('19:30');
    expect(modelFixture.componentInstance.value).toBe(saved);
    field.value = '14:30';
    field.dispatchEvent(new Event('input', {bubbles: true}));
    expect(modelFixture.componentInstance.value).toEqual({instant: '2026-12-15T14:30:00.000Z', timeZone: 'UTC'});
  });
});
