import {AbstractControl, ValueChangeEvent} from '@angular/forms';
import {filter, Subscription, take} from 'rxjs';

const pendingByGroup = new WeakMap<AbstractControl, Map<string, WeakMap<AbstractControl, boolean>>>();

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
  let pendingByKey = pendingByGroup.get(group);
  if (!pendingByKey) pendingByGroup.set(group, (pendingByKey = new Map()));
  let pending = pendingByKey.get(key);
  if (!pending) pendingByKey.set(key, (pending = new WeakMap()));
  const notifications = new Map<AbstractControl, boolean>();
  for (const control of controls) {
    if (!control) continue;
    const invalid = isInvalid(control);
    if (setChildError(control, key, invalid)) pending.set(control, invalid);
    if (pending.has(control)) notifications.set(control, invalid);
  }
  if (!notifications.size) return;

  const notify = () => {
    for (const [control, invalid] of notifications) {
      // Another validation can already have published or superseded this error.
      if (pending.get(control) !== invalid || control.hasError(key) !== invalid) continue;
      pending.delete(control);
      control.setErrors(control.errors);
    }
  };
  const validatedValue = group.value;
  let rootUpdate: Subscription | undefined;
  const groupUpdate = group.events
    .pipe(
      // Ignore reentrant events with a different aggregate and retain changes made by silent passes.
      filter((event) => event instanceof ValueChangeEvent && event.value === validatedValue),
      take(1),
    )
    .subscribe((event) => {
      const root = group.root;
      // The unified value event carries the refreshed aggregate before valueChanges listeners run.
      if (root === group) notify();
      else {
        rootUpdate = root.events
          .pipe(
            filter((rootEvent) => rootEvent instanceof ValueChangeEvent && rootEvent.source === event.source),
            take(1),
          )
          .subscribe(notify);
      }
    });

  queueMicrotask(() => {
    groupUpdate.unsubscribe();
    // A nested onlySelf update does not refresh ancestor values. Keep the notification pending
    // until an eventful update reaches the root, since setErrors would also notify ancestors.
    rootUpdate?.unsubscribe();
  });
}
