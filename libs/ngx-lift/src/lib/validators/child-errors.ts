import {AbstractControl} from '@angular/forms';
import {Subscription, take} from 'rxjs';

/**
 * Apply a group validator's error while preserving errors owned by other validators.
 * @param control - Child control that owns the error, if present.
 * @param key - Error key owned by the group validator.
 * @param invalid - Whether the child currently violates the rule.
 * @returns Whether the error was added or removed.
 */
export function setChildError(control: AbstractControl | null, key: string, invalid: boolean): boolean {
  if (!control || control.hasError(key) === invalid) return false;

  const errors = {...control.errors};
  if (invalid) errors[key] = true;
  else delete errors[key];
  control.setErrors(Object.keys(errors).length ? errors : null, {emitEvent: false});
  return true;
}

/**
 * Publish child status changes after Angular refreshes the enclosing form during an emitting update.
 * @param group - Group or array whose validator changed the child errors.
 * @param changed - Children whose errors were added or removed during this validation pass.
 */
export function notifyChildErrorChanges(group: AbstractControl, changed: AbstractControl[]): void {
  if (!changed.length) return;
  // Angular creates a fresh aggregate value for each validation pass, including silent ones.
  const validatedValue = group.value;
  const notify = () => {
    for (const control of changed) {
      if (group.value !== validatedValue) return;
      control.setErrors(control.errors);
    }
  };
  let rootUpdate: Subscription | undefined;
  const groupUpdate = group.valueChanges.pipe(take(1)).subscribe(() => {
    if (group.value !== validatedValue) return;
    const root = group.root;
    if (root === group) notify();
    else rootUpdate = root.valueChanges.pipe(take(1)).subscribe(notify);
  });

  queueMicrotask(() => {
    groupUpdate.unsubscribe();
    // An onlySelf update publishes the group's value without refreshing the root.
    if (rootUpdate && !rootUpdate.closed) {
      rootUpdate.unsubscribe();
      notify();
    }
  });
}
