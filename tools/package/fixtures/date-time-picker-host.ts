import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [DateTimePickerComponent, ReactiveFormsModule],
  template: `
    <cll-datetime-picker
      label="Run once"
      timeZone="UTC"
      min="2026-12-15T09:00:00.000Z"
      max="2026-12-15T18:00:00.000Z"
      showSeconds
      [readonly]="locked"
      [formControl]="runAt"
    />
  `,
})
export class DateTimePickerHost {
  readonly locked = false;
  readonly runAt = new FormControl<{instant: string; timeZone: string} | null>(null);
}
