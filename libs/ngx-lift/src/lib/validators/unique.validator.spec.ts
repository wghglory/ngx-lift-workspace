import {TestBed} from '@angular/core/testing';
import {AbstractControl, FormBuilder, FormControl, FormGroup, ValueChangeEvent} from '@angular/forms';

import {revalidateOnChange} from '../signals/form-bindings';
import {controlStatus} from '../signals/form-signals';
import {UniqueValidator} from './unique.validator';

describe('UniqueValidator', () => {
  it('respects silent model updates while marking and clearing duplicate keys', () => {
    const form = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const firstStatus = TestBed.runInInjectionContext(() => controlStatus(form.controls.a));
    const events = vi.fn();
    form.statusChanges.subscribe(events);
    form.controls.a.statusChanges.subscribe(events);
    form.controls.b.statusChanges.subscribe(events);
    form.patchValue({b: 'a'}, {emitEvent: false});
    expect(form.controls.a.hasError('notUnique')).toBe(true);
    expect(firstStatus()).toBe('VALID');
    form.patchValue({b: 'b'}, {emitEvent: false});
    expect(form.valid).toBe(true);
    expect(events).not.toHaveBeenCalled();
    form.controls.b.setValue('a');
    expect(firstStatus()).toBe('INVALID');
    form.controls.b.setValue('b');
    expect(firstStatus()).toBe('VALID');
  });

  it('publishes nested child errors after the outer form has refreshed its value', () => {
    const fields = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const outer = new FormGroup({fields});
    const status = TestBed.runInInjectionContext(() => controlStatus(fields.controls.a));
    const observed: (string | null | undefined)[] = [];
    outer.statusChanges.subscribe(() => observed.push(outer.value.fields?.b));

    for (const [value, expectedStatus] of [
      ['a', 'INVALID'],
      ['b', 'VALID'],
    ] as const) {
      observed.length = 0;
      fields.controls.b.setValue(value);
      expect(observed.length).toBeGreaterThan(0);
      expect(new Set(observed)).toEqual(new Set([value]));
      expect(status()).toBe(expectedStatus);
    }
  });

  it('publishes the sibling status before outer valueChanges listeners run', () => {
    const fields = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const outer = new FormGroup({fields});
    const status = TestBed.runInInjectionContext(() => controlStatus(fields.controls.a));
    const observed: string[] = [];
    outer.valueChanges.subscribe(() => observed.push(status()));

    fields.controls.b.setValue('a');
    fields.controls.b.setValue('b');

    expect(observed).toEqual(['INVALID', 'VALID']);
  });

  it('retains pending sibling notifications through equivalent nested revalidation', () => {
    const fields = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const outer = new FormGroup({fields});
    TestBed.runInInjectionContext(() => revalidateOnChange(fields, outer));
    const first = TestBed.runInInjectionContext(() => controlStatus(fields.controls.a));
    const second = TestBed.runInInjectionContext(() => controlStatus(fields.controls.b));

    fields.controls.b.setValue('a');
    expect([first(), second()]).toEqual(['INVALID', 'INVALID']);
    fields.controls.b.setValue('b');
    expect([first(), second()]).toEqual(['VALID', 'VALID']);
  });

  it('publishes a silent duplicate on the next eventful edit in the same group', () => {
    const form = new FormGroup(
      {a: new FormControl('a'), b: new FormControl('b'), c: new FormControl('c')},
      UniqueValidator.unique(),
    );
    const status = TestBed.runInInjectionContext(() => controlStatus(form.controls.a));

    form.patchValue({b: 'a'}, {emitEvent: false});
    expect(status()).toBe('VALID');
    form.controls.c.setValue('a');
    expect(status()).toBe('INVALID');
  });

  it('publishes sibling errors when an earlier value event listener revalidates the group', () => {
    const form = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const status = TestBed.runInInjectionContext(() => controlStatus(form.controls.a));
    let revalidate = true;
    form.events.subscribe((event) => {
      if (!(event instanceof ValueChangeEvent) || !revalidate) return;
      revalidate = false;
      form.updateValueAndValidity();
    });

    form.controls.b.setValue('a');
    expect(status()).toBe('INVALID');
  });

  it('defers notifications from nested onlySelf validation until the enclosing value is refreshed', async () => {
    const fields = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const outer = new FormGroup({fields});
    const status = TestBed.runInInjectionContext(() => controlStatus(fields.controls.a));
    const ancestorChanges = vi.fn();
    outer.statusChanges.subscribe(ancestorChanges);
    fields.patchValue({b: 'a'}, {onlySelf: true});
    await Promise.resolve();

    expect(fields.controls.a.hasError('notUnique')).toBe(true);
    expect(status()).toBe('VALID');
    expect(outer.value.fields?.b).toBe('b');
    expect(ancestorChanges).not.toHaveBeenCalled();

    fields.updateValueAndValidity();
    expect(status()).toBe('INVALID');
    expect(outer.value.fields?.b).toBe('a');
  });

  it('keeps silent nested validation silent through an unrelated outer update', async () => {
    const fields = new FormGroup({a: new FormControl('a'), b: new FormControl('b')}, UniqueValidator.unique());
    const outer = new FormGroup({fields, other: new FormControl('')});
    const changes = vi.fn();
    fields.controls.a.statusChanges.subscribe(changes);
    fields.patchValue({b: 'a'}, {emitEvent: false});
    outer.controls.other.setValue('changed');
    await Promise.resolve();

    expect(fields.controls.a.hasError('notUnique')).toBe(true);
    expect(changes).not.toHaveBeenCalled();
  });

  it('validates duplicate values in a FormGroup and removes only its own errors', () => {
    const first = new FormControl('same');
    const second = new FormControl('same');
    const form = new FormGroup({first, second}, UniqueValidator.unique());
    expect(form.errors).toEqual({notUnique: true});
    first.setErrors({...first.errors, server: true});
    second.setValue('different');
    expect(form.errors).toBeNull();
    expect(first.errors).toEqual({server: true});
  });

  it('should validate uniqueness for FormControl in FormArray', () => {
    const fb: FormBuilder = TestBed.inject(FormBuilder);
    const formArray = fb.array(
      [fb.control(1), fb.control(2), fb.control(3), fb.control(''), fb.control(null)],
      [UniqueValidator.unique()],
    );

    expect(formArray.valid).toBeTruthy();
    for (const control of formArray.controls) {
      expect(control.errors).toBeNull();
    }

    // Duplicate value
    formArray.push(fb.control(2));
    expect(formArray.valid).toBeFalsy();
    expect(formArray.errors).toEqual({notUnique: true});

    // One pair of duplicate values
    const duplicatedControlIndex = [1, 5];
    for (let i = 0; i < formArray.length; i++) {
      if (duplicatedControlIndex.includes(i)) {
        expect(formArray.at(i).errors).toEqual({notUnique: true});
      } else {
        expect(formArray.at(i).errors).toBeNull();
      }
    }
  });

  it('should validate uniqueness for multiple duplications in FormArray', () => {
    const fb: FormBuilder = TestBed.inject(FormBuilder);
    const formArray = fb.array(
      [fb.control(1), fb.control(2), fb.control(3), fb.control(''), fb.control(''), fb.control(null)],
      [UniqueValidator.unique()],
    );

    const setChildValue = (i: number, value = i + 1) => {
      formArray.at(i).setValue(value);
    };

    // More than one pair of duplicate values
    setChildValue(0, 1);
    setChildValue(1, 1);

    setChildValue(2, 2);
    setChildValue(3, 2);

    setChildValue(4, 3);
    setChildValue(5, 3);

    expect(formArray.valid).toBeFalsy();

    for (const control of formArray.controls) {
      expect(control.errors).toEqual({notUnique: true});
    }

    // No duplicate value by changing one of the duplicate values
    for (let i = 0; i < formArray.length; i++) {
      setChildValue(i);
    }
    expect(formArray.valid).toBeTruthy();
    for (const control of formArray.controls) {
      expect(control.errors).toBeNull();
    }
  });

  it('should validate uniqueness for nested controls in FormArray', () => {
    const fb: FormBuilder = TestBed.inject(FormBuilder);
    const formArray = fb.array(
      [
        fb.group({key: fb.control(1), value: fb.control(1)}),
        fb.group({key: fb.control(''), value: fb.control('')}),
        fb.group({key: fb.control(''), value: fb.control('')}),
        fb.group({key: fb.control(NaN), value: fb.control(NaN)}),
        fb.group({key: fb.control(NaN), value: fb.control(NaN)}),
      ],
      [
        UniqueValidator.unique((c) => {
          const keyControl = c.get('key');
          // In test context, key control always exists
          return keyControl as AbstractControl;
        }),
      ],
    );

    expect(formArray.valid).toBeTruthy();

    formArray.controls[1].get('key')?.setValue(1);

    expect(formArray.valid).toBeFalsy();
    expect(formArray.controls[1].get('key')?.errors).toEqual({
      notUnique: true,
    });
  });

  it('should validate uniqueness for FormGroup in FormArray', () => {
    const fb: FormBuilder = TestBed.inject(FormBuilder);
    const formArray = fb.array(
      [fb.group({key: fb.control(''), value: fb.control('')})],
      [UniqueValidator.unique((control) => (control as FormGroup<{key: FormControl<string>}>).controls.key)],
    );

    expect(formArray.valid).toBeTruthy();

    // Duplicate value
    formArray.push(fb.group({key: fb.control('duplicate'), value: fb.control('v')}));
    formArray.push(fb.group({key: fb.control('duplicate'), value: fb.control('v')}));

    expect(formArray.valid).toBeFalsy();
    expect(formArray.errors).toEqual({notUnique: true});

    // Unique value
    formArray.at(1).controls.key.setValue('unique');
    expect(formArray.errors).toBeNull();
  });
});
