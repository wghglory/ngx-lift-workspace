import {
  afterNextRender,
  APP_ID,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  forwardRef,
  inject,
  InjectionToken,
  input,
  OnChanges,
  Renderer2,
  signal,
  SimpleChanges,
  viewChild,
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import {ClrLiftI18nService} from '../../services/clr-lift-i18n.service';
import {registerTranslations} from '../../services/translation-registration';
import {canonicalEpoch, DateTimeCandidate, projectInstant, resolveWallTime} from './date-time-adapter';
import {dateTimePickerMessages} from './date-time-picker.l10n';
import {ReprojectionValidation} from './reprojection-validation';

interface DateTimeValue {
  instant: string;
  timeZone: string;
}

interface EditorState {
  wall: string;
  candidates: readonly DateTimeCandidate[];
  selected?: DateTimeCandidate;
  error?: 'parse' | 'gap' | 'overlap';
}

const emptyEditor: EditorState = {wall: '', candidates: []};
const pickerIds = new InjectionToken<{next: number}>('Date-time picker IDs', {
  providedIn: 'root',
  factory: () => ({next: 0}),
});

/** Native wall-date/time editor that resolves edits to a UTC instant and an entry time zone. */
@Component({
  selector: 'cll-datetime-picker',
  templateUrl: './date-time-picker.component.html',
  styleUrl: './date-time-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DateTimePickerComponent), multi: true},
    {provide: NG_VALIDATORS, useExisting: forwardRef(() => DateTimePickerComponent), multi: true},
  ],
  host: {'(focusout)': 'handleFocusOut($event)'},
})
export class DateTimePickerComponent implements ControlValueAccessor, Validator, OnChanges {
  /** Visible, caller-localized label. */
  readonly label = input.required<string>();
  /** Zone used to interpret new edits and display written instants. */
  readonly timeZone = input<'local' | 'UTC'>('local');
  /** Inclusive bounds in canonical UTC ISO form, with milliseconds. */
  readonly min = input<string>();
  readonly max = input<string>();
  /** Keep the displayed value and occurrence available for inspection. */
  readonly readonly = input(false, {transform: booleanAttribute});

  protected readonly id = `cll-datetime-${inject(APP_ID)}-${inject(pickerIds).next++}`;
  protected readonly i18n = inject(ClrLiftI18nService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly editor = viewChild<ElementRef<HTMLInputElement>>('editor');
  private readonly browserZone = signal<string | undefined>(undefined);
  protected readonly zone = computed(() => (this.timeZone() === 'UTC' ? 'UTC' : this.browserZone()));
  private readonly disabled = signal(false);
  protected readonly editorDisabled = computed(() => !this.zone() || this.disabled());

  // Angular owns commit timing. Keep the latest accepted edit for mode changes and discard operations.
  private accepted: unknown = null;
  protected readonly state = signal<EditorState>(emptyEditor);
  protected readonly projectedWall = signal('');
  private nativeValue = '';
  private nativeBadInput = false;
  private readonly showParse = signal(false);
  private readonly reprojectionValidation = new ReprojectionValidation();
  private onChange: (value: DateTimeValue | null) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  private onValidatorChange: () => void = () => undefined;
  private owner?: AbstractControl;
  private lastValidation: ValidationErrors | null = null;

  private readonly bounds = computed(() => {
    const min = canonicalEpoch(this.min());
    const max = canonicalEpoch(this.max());
    const invalid =
      (this.min() !== undefined && min === undefined) ||
      (this.max() !== undefined && max === undefined) ||
      (min !== undefined && max !== undefined && min > max);
    return {min, max, invalid};
  });

  protected readonly minHint = computed(() => this.boundHint(this.bounds().min));
  protected readonly maxHint = computed(() => this.boundHint(this.bounds().max));
  protected readonly overlap = computed(() => this.state().candidates.length === 2);
  protected readonly errors = computed(() => (this.disabled() ? null : this.editorErrors()));
  protected readonly message = computed(() => {
    const errors = this.errors();
    if (errors?.['parse'] && this.showParse()) return this.i18n.translate('date-time-picker.parse');
    if (errors?.['dst']?.kind === 'gap') return this.i18n.translate('date-time-picker.gap');
    if (errors?.['min']) return this.i18n.translate('date-time-picker.tooEarly');
    if (errors?.['max']) return this.i18n.translate('date-time-picker.tooLate');
    if (errors?.['dateTimeConfig']) return this.i18n.translate('date-time-picker.invalidBounds');
    return '';
  });
  protected readonly description = computed(() => {
    const ids = [`${this.id}-zone`];
    if (this.minHint()) ids.push(`${this.id}-min`);
    if (this.maxHint()) ids.push(`${this.id}-max`);
    if (this.overlap()) ids.push(`${this.id}-legend`);
    if (this.message()) ids.push(`${this.id}-message`);
    return ids.join(' ');
  });

  constructor() {
    registerTranslations(this.i18n, 'date-time-picker', dateTimePickerMessages);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      this.browserZone.set(Intl.DateTimeFormat().resolvedOptions().timeZone);
      this.restoreAccepted();
      if (this.timeZone() === 'local') {
        this.refreshValidation(true);
      }
      const form = this.editor()?.nativeElement.form;
      if (form) {
        // Refresh native badInput before Angular synchronizes submit-mode controls and emits ngSubmit.
        destroy.onDestroy(this.renderer.listen(form, 'submit', () => this.checkForSubmission(), {capture: true}));
      }
    });
  }

  ngOnChanges(changes: SimpleChanges<DateTimePickerComponent>): void {
    if (changes.timeZone || (changes.readonly && this.readonly() && this.hasUnresolvedEdit())) this.restoreAccepted();
    if (changes.timeZone || changes.min || changes.max || changes.readonly) {
      this.refreshValidation(!!changes.timeZone);
    }
  }

  writeValue(value: unknown): void {
    this.reprojectionValidation.clear();
    this.accepted = value;
    this.restoreAccepted();
  }

  registerOnChange(callback: (value: DateTimeValue | null) => void): void {
    this.onChange = callback;
  }

  registerOnTouched(callback: () => void): void {
    this.onTouched = callback;
  }

  registerOnValidatorChange(callback: () => void): void {
    this.onValidatorChange = callback;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
    if (disabled && this.hasUnresolvedEdit()) this.restoreAccepted();
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.owner !== control) this.reprojectionValidation.clear();
    this.owner = control;
    return (this.lastValidation = this.validationFor(control.value));
  }

  private validationFor(value: DateTimeValue | null | undefined): ValidationErrors | null {
    const visibleError = this.editorErrors();
    const zone = this.zone();
    if (visibleError || value == null || !zone) return visibleError;
    // A valid draft may be correcting an invalid value Angular is still buffering.
    const epoch = canonicalEpoch(value.instant);
    if (epoch === undefined || !projectInstant(epoch, zone)) return {parse: true};
    return this.boundsError(epoch);
  }

  private refreshValidation(statusOnly = false): void {
    const owner = this.owner;
    if (!owner || owner.disabled) return;
    // Angular revalidates on a committed CVA change. Avoid emitting a second
    // control value notification when only presentation changed.
    if (JSON.stringify(this.validationFor(owner.value)) === JSON.stringify(this.lastValidation)) return;
    if (statusOnly) {
      this.reprojectionValidation.refresh(owner);
    } else {
      this.onValidatorChange();
    }
  }

  protected readEditor(): void {
    const editor = this.editor()?.nativeElement;
    const zone = this.zone();
    if (!editor || !zone || this.disabled() || this.readonly()) return;
    const wall = editor.value;
    const badInput = editor.validity.badInput;
    if (wall === this.nativeValue && badInput === this.nativeBadInput) return;
    this.nativeValue = wall;
    this.nativeBadInput = badInput;
    const candidates = wall && !badInput ? resolveWallTime(wall, zone) : undefined;

    if (!wall && !badInput) {
      this.state.set(emptyEditor);
      this.commit(null, zone);
    } else if (candidates?.length === 1) {
      const selected = candidates[0];
      this.state.set({wall, candidates, selected});
      this.commit(selected.epoch, zone);
    } else {
      const error = !candidates ? 'parse' : candidates.length === 0 ? 'gap' : 'overlap';
      this.state.set({wall, candidates: candidates ?? [], error});
    }
    if (this.state().error !== 'parse') this.showParse.set(false);
    this.refreshValidation();
  }

  protected choose(candidate: DateTimeCandidate): void {
    const zone = this.zone();
    if (!zone || this.disabled() || this.readonly()) return;
    this.state.update(({wall, candidates}) => ({wall, candidates, selected: candidate}));
    this.commit(candidate.epoch, zone);
    this.refreshValidation();
  }

  protected focusOccurrence(event: MouseEvent, radio: HTMLInputElement): void {
    if (event.button !== 0 || this.editorDisabled() || this.readonly()) return;
    // Safari otherwise moves focus to the document body on radio pointer activation.
    event.preventDefault();
    radio.focus({preventScroll: true});
  }

  protected handleFocusOut(event: FocusEvent): void {
    this.readEditor();
    if (this.host.nativeElement.contains(event.relatedTarget as Node | null)) return;
    this.showParse.set(true);
    if (!this.disabled()) this.onTouched();
  }

  protected checkForSubmission(): void {
    this.readEditor();
    this.showParse.set(true);
  }

  protected occurrenceLabel(index: number, offset: string): string {
    return index === 0
      ? this.i18n.translate('date-time-picker.earlier', offset)
      : this.i18n.translate('date-time-picker.later', offset);
  }

  private hasUnresolvedEdit(): boolean {
    return !!(this.state().error || this.editor()?.nativeElement.validity?.badInput);
  }

  private commit(epoch: number | null, timeZone: string): void {
    const value = epoch === null ? null : {instant: new Date(epoch).toISOString(), timeZone};
    this.accepted = value;
    this.onChange(value);
  }

  private restoreAccepted(): void {
    const zone = this.zone();
    let next = emptyEditor;
    if (zone && this.accepted != null) {
      const epoch = canonicalEpoch((this.accepted as DateTimeValue).instant);
      const projection = epoch === undefined ? undefined : projectInstant(epoch, zone);
      const candidates = projection ? resolveWallTime(projection, zone) : undefined;
      const selected = candidates?.find((candidate) => candidate.epoch === epoch);
      next =
        projection && candidates && selected
          ? {wall: projection, candidates, selected}
          : {...emptyEditor, error: 'parse'};
    }
    this.state.set(next);
    this.showParse.set(next.error === 'parse');
    this.projectedWall.set(next.wall);
    // Repeated writes of the same model also reset a native partial edit.
    const editor = this.editor()?.nativeElement;
    if (editor) this.renderer.setProperty(editor, 'value', next.wall);
    this.nativeValue = editor?.value ?? next.wall;
    this.nativeBadInput = false;
  }

  private editorErrors(): ValidationErrors | null {
    if (this.bounds().invalid) return {dateTimeConfig: true};
    const {error, selected} = this.state();
    if (error === 'parse') return {parse: true};
    if (error) return {dst: {kind: error}};
    return selected ? this.boundsError(selected.epoch) : null;
  }

  private boundsError(epoch: number): ValidationErrors | null {
    const {min, max} = this.bounds();
    const actual = new Date(epoch).toISOString();
    if (min !== undefined && epoch < min) return {min: {min: this.min(), actual}};
    if (max !== undefined && epoch > max) return {max: {max: this.max(), actual}};
    return null;
  }

  private boundHint(epoch: number | undefined): string {
    const timeZone = this.zone();
    if (epoch === undefined || !timeZone) return '';
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      timeZone,
      calendar: 'gregory',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3,
      timeZoneName: 'longOffset',
    }).format(epoch);
  }
}
