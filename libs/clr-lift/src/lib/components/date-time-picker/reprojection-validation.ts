import {DestroyRef, effect, inject, signal, untracked} from '@angular/core';
import {AbstractControl, ControlContainer, NgControlStatusGroup} from '@angular/forms';
import {Subscription} from 'rxjs';

// The Angular status directive reads the reactive status behind its host classes,
// including when validation runs with emitEvent disabled.
class ReactiveControlStatus extends NgControlStatusGroup {
  constructor(private readonly owner: AbstractControl) {
    super(
      new (class extends ControlContainer {
        override get control() {
          return owner;
        }
      })(),
    );
  }

  get pending(): boolean {
    return !this.isValid && this.owner.pending;
  }
}

interface PendingStatus {
  control: AbstractControl;
  status: ReactiveControlStatus;
  subscription: Subscription;
}

/** Publishes validity for zone reprojection without emitting a value change. */
export class ReprojectionValidation {
  private readonly pending = signal<PendingStatus[]>([]);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clear());
    effect(() => {
      for (const entry of this.pending()) {
        if (entry.status.pending) continue;
        untracked(() => {
          // Publishing a child's terminal status also notifies its ancestors.
          if (!this.pending().includes(entry)) return;
          this.remove(entry);
          if (entry.control.enabled) entry.control.setErrors(entry.control.errors);
        });
      }
    });
  }

  refresh(owner: AbstractControl): void {
    this.clear();
    owner.updateValueAndValidity({emitEvent: false});
    const pending: PendingStatus[] = [];
    for (let control: AbstractControl | null = owner; control !== null; control = control.parent) {
      if (!control.pending) continue;
      const entry: PendingStatus = {
        control,
        status: new ReactiveControlStatus(control),
        subscription: control.statusChanges.subscribe((status) => {
          if (status !== 'PENDING') this.remove(entry);
        }),
      };
      pending.push(entry);
    }
    this.pending.set(pending);
    owner.setErrors(owner.errors);
  }

  clear(): void {
    const pending = untracked(this.pending);
    if (!pending.length) return;
    for (const entry of pending) entry.subscription.unsubscribe();
    this.pending.set([]);
  }

  private remove(entry: PendingStatus): void {
    entry.subscription.unsubscribe();
    this.pending.update((pending) => pending.filter((candidate) => candidate !== entry));
  }
}
