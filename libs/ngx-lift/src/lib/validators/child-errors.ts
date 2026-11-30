import {AbstractControl, ValueChangeEvent} from '@angular/forms';
import {filter, Subscription, take} from 'rxjs';

/**
 * Apply a group validator's error while preserving errors owned by other validators.
 * @param control - Child control that owns the error.
 * @param key - Error key owned by the group validator.
 * @param invalid - Whether the child currently violates the rule.
 * @returns Whether the error was added or removed.
 */
function setChildError(control: AbstractControl, key: string, invalid: boolean): boolean {
  if (control.hasError(key) === invalid) return false;
  const errors = {...control.errors};
  if (invalid) errors[key] = true;
  else delete errors[key];
  control.setErrors(Object.keys(errors).length ? errors : null, {emitEvent: false});
  return true;
}

/**
 * Update cross-field errors and publish child statuses when Angular publishes the enclosing form update.
 * @param group - Group or array that owns the cross-field validator.
 * @param controls - Children checked by this validator.
 * @param key - Error key owned by the validator on each child.
 * @param isInvalid - Whether a given child violates the current rule.
 */
export function updateChildErrors(
  group: AbstractControl,
  controls: (AbstractControl | null)[],
  key: string,
  isInvalid: (control: AbstractControl) => boolean,
): void {
  const changed = new Map<AbstractControl, boolean>();
  for (const control of controls) {
    if (!control) continue;
    const invalid = isInvalid(control);
    if (setChildError(control, key, invalid)) changed.set(control, invalid);
  }
  if (!changed.size) return;

  const notify = () => {
    for (const [control, invalid] of changed) {
      // Another validator can rerun synchronously while an earlier child is notifying its listeners.
      if (control.hasError(key) === invalid) control.setErrors(control.errors);
    }
  };
  const validatedValue = group.value;
  const valueUpdate = filter((event): event is ValueChangeEvent<unknown> => event instanceof ValueChangeEvent);
  let rootUpdate: Subscription | undefined;
  const groupUpdate = group.events.pipe(valueUpdate, take(1)).subscribe((event) => {
    // A silent pass never publishes the aggregate value Angular created for it.
    if (event.value !== validatedValue) return;
    const root = group.root;
    // The unified value event carries the refreshed aggregate before public valueChanges callbacks run.
    if (root === group) notify();
    else rootUpdate = root.events.pipe(valueUpdate, take(1)).subscribe(notify);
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
