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
import {ClarityIcons, clockIcon, errorStandardIcon, ClrIcon} from '@clr/angular/icon';

import {ClrLiftI18nService} from '../../services/clr-lift-i18n.service';
import {registerTranslations} from '../../services/translation-registration';
import {
  canonicalEpoch,
  DateTimeCandidate,
  editablePrecision,
  projectInstant,
  resolveWallTime,
} from './date-time-adapter';
import {dateTimePickerMessages} from './date-time-picker.l10n';
import {ReprojectionValidation} from './reprojection-validation';

interface DateTimeValue {
  instant: string;
  timeZone: string;
}

interface EditorState {
  candidates: readonly DateTimeCandidate[];
  selected?: DateTimeCandidate;
  error?: 'parse' | 'gap' | 'overlap';
}

ClarityIcons.addIcons(clockIcon, errorStandardIcon);

const emptyEditor: EditorState = {candidates: []};
const pickerIds = new InjectionToken<{next: number}>('Date-time picker IDs', {
  providedIn: 'root',
  factory: () => ({next: 0}),
});

/** Native wall-date/time editor that resolves edits to a UTC instant and an entry time zone. */
@Component({
  selector: 'cll-datetime-picker',
  imports: [ClrIcon],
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
  /** Show editable seconds. Fractional seconds are never displayed in the editor. */
  readonly showSeconds = input(false, {transform: booleanAttribute});

  protected readonly id = `cll-datetime-${inject(APP_ID)}-${inject(pickerIds).next++}`;
  protected readonly i18n = inject(ClrLiftI18nService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly dateInput = viewChild<ElementRef<HTMLInputElement>>('dateInput');
  private readonly timeInput = viewChild<ElementRef<HTMLInputElement>>('timeInput');
  private readonly browserZone = signal<string | undefined>(undefined);
  protected readonly zone = computed(() => (this.timeZone() === 'UTC' ? 'UTC' : this.browserZone()));
  protected readonly zoneName = computed(() => {
    const timeZone = this.zone();
    if (!timeZone || timeZone === 'UTC') return timeZone;
    return (
      new Intl.DateTimeFormat(this.i18n.locale(), {timeZone, timeZoneName: 'longGeneric'})
        .formatToParts(0)
        .find((part) => part.type === 'timeZoneName')?.value ?? timeZone
    );
  });
  private readonly disabled = signal(false);
  protected readonly editorDisabled = computed(() => !this.zone() || this.disabled());

  // Angular owns commit timing. Keep the latest accepted edit for mode changes and discard operations.
  private accepted: unknown = null;
  protected readonly state = signal<EditorState>(emptyEditor);
  protected readonly projectedDate = signal('');
  protected readonly projectedTime = signal('');
  private nativeWall = 'T';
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
  private readonly availablePrecision = computed(() => {
    const zone = this.zone();
    const {min, max, invalid} = this.bounds();
    if (!zone || invalid || (min === undefined && max === undefined)) return 'minute';
    return editablePrecision(min, max, zone);
  });
  private readonly precisionFeedback = computed(() => {
    if (this.editorDisabled() || this.readonly()) return '';
    const precision = this.availablePrecision();
    if (!precision) return this.i18n.translate('date-time-picker.adjustPrecisionBounds');
    if (precision === 'second' && !this.showSeconds()) {
      return this.i18n.translate('date-time-picker.enableSecondsForBounds');
    }
    return '';
  });
  protected readonly message = computed(() => {
    const errors = this.errors();
    if (errors?.['parse'] && this.showParse()) return this.i18n.translate('date-time-picker.parse');
    if (errors?.['dst']?.kind === 'gap') return this.i18n.translate('date-time-picker.gap');
    if (errors?.['dst']?.kind === 'overlap') return this.i18n.translate('date-time-picker.overlap');
    if (errors?.['min']) return this.precisionFeedback() || this.i18n.translate('date-time-picker.tooEarly');
    if (errors?.['max']) return this.precisionFeedback() || this.i18n.translate('date-time-picker.tooLate');
    if (errors?.['dateTimeConfig']) return this.i18n.translate('date-time-picker.invalidBounds');
    return '';
  });
  protected readonly precisionHint = computed(() => {
    const feedback = this.precisionFeedback();
    return feedback === this.message() ? '' : feedback;
  });
  protected readonly description = computed(() => {
    const ids = [`${this.id}-zone`];
    if (this.minHint()) ids.push(`${this.id}-min`);
    if (this.maxHint()) ids.push(`${this.id}-max`);
    if (this.overlap()) ids.push(`${this.id}-legend`);
    if (this.message()) ids.push(`${this.id}-message`);
    if (this.precisionHint()) ids.push(`${this.id}-precision`);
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
      const form = this.dateInput()?.nativeElement.form;
      if (form) {
        // Refresh native badInput before Angular synchronizes submit-mode controls and emits ngSubmit.
        destroy.onDestroy(this.renderer.listen(form, 'submit', () => this.checkForSubmission(), {capture: true}));
      }
    });
  }

  ngOnChanges(changes: SimpleChanges<DateTimePickerComponent>): void {
    if (changes.timeZone || changes.showSeconds || (changes.readonly && this.readonly() && this.hasUnresolvedEdit())) {
      this.restoreAccepted();
    }
    if (changes.timeZone || changes.min || changes.max || changes.readonly || changes.showSeconds) {
      this.refreshValidation(!!(changes.timeZone || changes.showSeconds));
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
    const date = this.dateInput()?.nativeElement;
    const time = this.timeInput()?.nativeElement;
    const zone = this.zone();
    if (!date || !time || !zone || this.disabled() || this.readonly()) return;
    const wall = `${date.value}T${time.value}`;
    const badInput = date.validity.badInput || time.validity.badInput;
    if (wall === this.nativeWall && badInput === this.nativeBadInput) return;
    this.nativeWall = wall;
    this.nativeBadInput = badInput;
    const candidates =
      date.value && time.value && !badInput
        ? resolveWallTime(`${date.value}T${this.displayTime(time.value)}`, zone)
        : undefined;

    if (!date.value && !time.value && !badInput) {
      this.state.set(emptyEditor);
      this.commit(null, zone);
    } else if (candidates?.length === 1) {
      const selected = candidates[0];
      this.state.set({candidates, selected});
      this.commit(selected.epoch, zone);
    } else {
      const error = !candidates ? 'parse' : candidates.length === 0 ? 'gap' : 'overlap';
      this.state.set({candidates: candidates ?? [], error});
    }
    if (this.state().error !== 'parse') this.showParse.set(false);
    this.refreshValidation();
  }

  protected choose(candidate: DateTimeCandidate): void {
    const zone = this.zone();
    if (!zone || this.disabled() || this.readonly()) return;
    this.state.update(({candidates}) => ({candidates, selected: candidate}));
    this.commit(candidate.epoch, zone);
    this.refreshValidation();
  }

  protected clear(): void {
    const zone = this.zone();
    if (!zone || this.editorDisabled() || this.readonly()) return;
    if (this.accepted == null && this.nativeWall === 'T' && !this.nativeBadInput) return;
    this.accepted = null;
    this.restoreAccepted();
    this.onChange(null);
    this.refreshValidation();
  }

  protected focusOnPointer(event: MouseEvent, target: HTMLElement): void {
    if (event.button !== 0 || this.editorDisabled() || this.readonly()) return;
    // Safari can leave focus on the body after clicking a radio or button.
    event.preventDefault();
    target.focus({preventScroll: true});
  }

  protected handleFocusOut(event: FocusEvent): void {
    this.readEditor();
    if (this.host.nativeElement.contains(event.relatedTarget as Node | null)) return;
    this.showParse.set(this.state().error === 'parse');
    if (!this.disabled()) this.onTouched();
  }

  protected checkForSubmission(): void {
    this.readEditor();
    this.showParse.set(this.state().error === 'parse');
  }

  protected occurrenceLabel(index: number, offset: string): string {
    return index === 0
      ? this.i18n.translate('date-time-picker.earlier', offset)
      : this.i18n.translate('date-time-picker.later', offset);
  }

  private hasUnresolvedEdit(): boolean {
    return !!(
      this.state().error ||
      this.dateInput()?.nativeElement.validity.badInput ||
      this.timeInput()?.nativeElement.validity.badInput
    );
  }

  private commit(epoch: number | null, timeZone: string): void {
    const value = epoch === null ? null : {instant: new Date(epoch).toISOString(), timeZone};
    this.accepted = value;
    this.onChange(value);
  }

  private restoreAccepted(): void {
    const zone = this.zone();
    let next = emptyEditor;
    let date = '';
    let time = '';
    if (zone && this.accepted != null) {
      const epoch = canonicalEpoch((this.accepted as DateTimeValue).instant);
      const projection = epoch === undefined ? undefined : projectInstant(epoch, zone);
      const candidates = projection ? resolveWallTime(projection, zone) : undefined;
      const selected = candidates?.find((candidate) => candidate.epoch === epoch);
      if (projection && candidates && selected) {
        const [day, clock] = projection.split('T');
        date = day;
        time = this.displayTime(clock);
        next = {candidates, selected};
      } else {
        next = {...emptyEditor, error: 'parse'};
      }
    }
    this.state.set(next);
    this.showParse.set(next.error === 'parse');
    this.projectedDate.set(date);
    this.projectedTime.set(time);
    // Repeated writes of the same model also reset a native partial edit.
    const dateElement = this.dateInput()?.nativeElement;
    const timeElement = this.timeInput()?.nativeElement;
    if (dateElement) this.renderer.setProperty(dateElement, 'value', date);
    if (timeElement) this.renderer.setProperty(timeElement, 'value', time);
    this.nativeWall = `${dateElement?.value ?? date}T${timeElement?.value ?? time}`;
    this.nativeBadInput = false;
  }

  private displayTime(time: string): string {
    return time.slice(0, this.showSeconds() ? 8 : 5);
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
    const instant = new Date(epoch);
    const hasFraction = instant.getUTCMilliseconds() > 0;
    const wall = projectInstant(epoch, timeZone);
    const hasSeconds = wall !== undefined && wall.slice(-6, -4) !== '00';
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      timeZone,
      calendar: 'gregory',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: this.showSeconds() || hasFraction || hasSeconds ? '2-digit' : undefined,
      fractionalSecondDigits: hasFraction ? 3 : undefined,
      timeZoneName: 'longOffset',
    }).format(epoch);
  }
}
