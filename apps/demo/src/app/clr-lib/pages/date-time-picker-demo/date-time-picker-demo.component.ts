import {JsonPipe} from '@angular/common';
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent, PageContainerComponent, TranslatePipe} from 'clr-lift';
import {toSignalForm} from 'ngx-lift';

import {DemoPlaygroundComponent} from '../../../shared/components/demo-playground/demo-playground.component';
import {highlight} from '../../../shared/utils/highlight.util';

type RunTime = {instant: string; timeZone: string} | null;

@Component({
  selector: 'app-date-time-picker-demo',
  imports: [
    DateTimePickerComponent,
    DemoPlaygroundComponent,
    FormsModule,
    JsonPipe,
    PageContainerComponent,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './date-time-picker-demo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateTimePickerDemoComponent {
  protected readonly savedExample = {instant: '2026-12-15T19:30:42.123Z', timeZone: 'America/New_York'};
  protected readonly model = signal<RunTime>(this.savedExample);

  protected readonly zone = signal<'local' | 'UTC'>('local');
  protected readonly readonly = signal(false);
  protected readonly bound = signal<string | undefined>(undefined);
  protected readonly runAt = new FormControl<RunTime>(this.savedExample, {updateOn: 'blur'});
  protected readonly scheduleForm = new FormGroup({runAt: this.runAt});
  protected readonly saved = signal<RunTime | undefined>(undefined);

  protected readonly deferredForm = new FormGroup({
    runAt: new FormControl<RunTime>(this.savedExample, {updateOn: 'submit'}),
  });
  protected readonly deferred = toSignalForm(this.deferredForm);
  protected readonly deferredSaved = signal<RunTime | undefined>(undefined);

  protected readonly basicCode = highlight(`
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [DateTimePickerComponent, FormsModule],
  template: '<cll-datetime-picker label="Run once" timeZone="UTC" [(ngModel)]="runAt" />',
})
export class RunTimeExample {
  runAt: {instant: string; timeZone: string} | null = null;
}
`);

  protected readonly blurCode = highlight(`import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [DateTimePickerComponent, ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="save(submitButton)">
      <cll-datetime-picker
        label="Run once"
        formControlName="runAt"
        min="2026-11-01T05:30:00.000Z"
        max="2026-11-01T06:30:00.000Z"
      />
      <button #submitButton type="submit">Submit</button>
    </form>
  \`,
})
export class RunTimeExample {
  readonly form = new FormGroup({
    runAt: new FormControl<{instant: string; timeZone: string} | null>(null, {updateOn: 'blur'}),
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
      <button type="submit">Submit</button>
    </form>
  \`,
})
export class RunTimeExample {
  readonly form = new FormGroup({
    runAt: new FormControl<{instant: string; timeZone: string} | null>(null, {updateOn: 'submit'}),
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

  protected save(submitButton: HTMLButtonElement): void {
    // An implicit submit can happen while the editor still owns focus.
    submitButton.focus();
    this.saved.set(this.scheduleForm.valid ? this.runAt.value : undefined);
  }

  protected saveDeferred(): void {
    this.deferredSaved.set(this.deferredForm.valid ? this.deferred.submitValue().runAt : undefined);
  }
}
