import {AbstractControl} from '@angular/forms';
import {take} from 'rxjs';

/** Apply a group validator's error without disturbing errors owned by other validators. */
export function setChildError(control: AbstractControl | null, key: string, invalid: boolean): boolean {
  if (!control || control.hasError(key) === invalid) return false;

  const errors = {...control.errors};
  if (invalid) errors[key] = true;
  else delete errors[key];
  control.setErrors(Object.keys(errors).length ? errors : null, {emitEvent: false});
  return true;
}

/** Forward child status changes only if Angular publishes the corresponding group update. */
export function notifyChildErrorChanges(group: AbstractControl, changed: AbstractControl[]): void {
  if (!changed.length) return;
  // Angular builds a fresh group/array value before it runs validators. An explicitly silent pass never emits it.
  const validatedValue = group.value;
  const subscription = group.valueChanges.pipe(take(1)).subscribe(() => {
    for (const control of changed) {
      if (group.value !== validatedValue) return;
      control.setErrors(control.errors);
    }
  });
  // Angular publishes synchronously after validation. Release the listener when the update was silent.
  queueMicrotask(() => subscription.unsubscribe());
}
