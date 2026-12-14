import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ClrLiftI18nService, DateTimePickerComponent, PageContainerComponent, TranslatePipe} from 'clr-lift';
import {toSignalForm} from 'ngx-lift';

import {DemoPlaygroundComponent} from '../../../shared/components/demo-playground/demo-playground.component';
import {highlight} from '../../../shared/utils/highlight.util';

type RunTime = {instant: string; timeZone: string} | null;

const windows = {
  standard: {min: '2026-11-01T05:00:00.000Z', max: '2026-11-01T07:00:00.000Z'},
  later: {min: '2026-11-01T06:00:00.000Z', max: '2026-11-01T08:00:00.000Z'},
  unrestricted: {min: undefined, max: undefined},
};

@Component({
  selector: 'app-date-time-picker-demo',
  imports: [
    DateTimePickerComponent,
    DemoPlaygroundComponent,
    FormsModule,
    PageContainerComponent,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './date-time-picker-demo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimePickerDemoComponent {
  private readonly i18n = inject(ClrLiftI18nService);
  private readonly browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  private readonly writtenExample = {instant: '2026-12-15T19:30:42.123Z', timeZone: 'UTC'};
  protected readonly model = signal<RunTime>(this.writtenExample);
  protected readonly showSeconds = signal(false);

  protected readonly zone = signal<'local' | 'UTC'>('local');
  protected readonly readonly = signal(false);
  protected readonly scheduleShowSeconds = signal(false);
  protected readonly window = signal<keyof typeof windows>('standard');
  protected readonly bounds = computed(() => windows[this.window()]);
  protected readonly runAt = new FormControl<RunTime>(
    {instant: '2026-11-01T05:30:00.000Z', timeZone: this.browserZone},
    {updateOn: 'blur'},
  );
  protected readonly scheduleForm = new FormGroup({runAt: this.runAt});
  protected readonly saved = signal<RunTime | undefined>(undefined);

  protected readonly deferredForm = new FormGroup({
    runAt: new FormControl<RunTime>({...this.writtenExample, timeZone: this.browserZone}, {updateOn: 'submit'}),
  });
  protected readonly deferred = toSignalForm(this.deferredForm);
  protected readonly deferredSaved = signal<RunTime | undefined>(undefined);

  protected readonly basicCode = highlight(`
import {Component, inject, LOCALE_ID} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [DateTimePickerComponent, FormsModule],
  template: \`
    <label>
      <input type="checkbox" [(ngModel)]="showSeconds" />
      Show seconds
    </label>
    <cll-datetime-picker label="Run once" timeZone="UTC" [(ngModel)]="runAt" [showSeconds]="showSeconds" />
    @if (runAt; as value) {
      <time [attr.datetime]="value.instant">{{ format(value.instant) }}</time>
    }
  \`,
})
export class RunTimeExample {
  private readonly locale = inject(LOCALE_ID);
  showSeconds = false;
  runAt: {instant: string; timeZone: string} | null = {
    instant: '2026-12-15T19:30:42.123Z',
    timeZone: 'UTC',
  };

  format(instant: string): string {
    return new Intl.DateTimeFormat(this.locale, {
      timeZone: 'UTC',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: this.showSeconds ? '2-digit' : undefined,
      timeZoneName: 'long',
    }).format(new Date(instant));
  }
}
`);

  protected readonly blurCode = highlight(`import {Component} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [DateTimePickerComponent, FormsModule, ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="save(submitButton)">
      <label>
        <input type="checkbox" [(ngModel)]="showSeconds" [ngModelOptions]="{standalone: true}" />
        Show seconds
      </label>
      <cll-datetime-picker
        label="Run once"
        formControlName="runAt"
        min="2026-11-01T05:00:00.000Z"
        max="2026-11-01T07:00:00.000Z"
        [showSeconds]="showSeconds"
      />
      <button #submitButton type="submit">Save</button>
    </form>
  \`,
})
export class RunTimeExample {
  showSeconds = false;
  readonly form = new FormGroup({
    runAt: new FormControl<{instant: string; timeZone: string} | null>(
      {
        instant: '2026-11-01T05:30:00.000Z',
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      {updateOn: 'blur'},
    ),
  });
  saved = this.form.getRawValue();

  save(submitButton: HTMLButtonElement) {
    submitButton.focus();
    if (this.form.valid) this.saved = this.form.getRawValue();
  }
}`);

  protected readonly submitCode = highlight(`
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';
import {toSignalForm} from 'ngx-lift';

@Component({
  imports: [DateTimePickerComponent, ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="save()">
      <cll-datetime-picker label="Run once" formControlName="runAt" />
      <button type="submit">Save</button>
    </form>
  \`,
})
export class RunTimeExample {
  readonly form = new FormGroup({
    runAt: new FormControl<{instant: string; timeZone: string} | null>(
      {
        instant: '2026-12-15T19:30:42.123Z',
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      {updateOn: 'submit'},
    ),
  });
  readonly state = toSignalForm(this.form);
  saved = this.state.submitValue();

  save() {
    if (this.form.valid) this.saved = this.state.submitValue();
  }
}
`);

  protected toggleDisabled(): void {
    if (this.runAt.disabled) this.runAt.enable();
    else this.runAt.disable();
  }

  protected display(value: NonNullable<RunTime>, showSeconds = false): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      timeZone: value.timeZone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: showSeconds ? '2-digit' : undefined,
      timeZoneName: 'long',
    }).format(new Date(value.instant));
  }

  protected save(submitButton: HTMLButtonElement): void {
    // An implicit submit can happen while the editor still owns focus.
    submitButton.focus();
    this.saved.set(this.scheduleForm.valid ? this.runAt.value : undefined);
  }

  protected saveDeferred(): void {
    this.deferredSaved.set(this.deferredForm.valid ? this.deferred.submitValue().runAt : undefined);
  }
}
