# Date, time, date-time, ranges, and calendar

Owner: clr-lift maintainers. Package: clr-lift. Approval: feature API pending; template/contract coverage updated
October 17, 2026.

Status: **Draft; API approval pending**. Date-only review updated December 10, 2026. New selectors and types are
proposed.

## Applicable contracts

Temporal values, parsing/validation, CVA, calendar keyboard/focus and localization apply. Date-only, wall-time and
instant semantics are separate; visible-range requests need cancellation, not a scheduling engine.

## First slice: one calendar date

**Decision (2026-12-10). Admission is pending public-API feasibility.** The reviewed downstream archive-retention editor
preloads an expiry into a string form control, edits it with Clarity and a minimum date, and converts the result to an
end-of-day instant on save. The date field owns editing and validating one calendar day. The application owns the cutoff
time and zone. Range, time, zoned date-time, calendar views, presets and disabled-day predicates remain outside this
slice.

The downstream save-conversion function was checked in Node with `TZ=UTC`. It produced `2026-03-02T23:59:59.999Z` for
`02/30/2026` and threw for `bogus`. An equivalent local-date conversion reproduces the rollover by constructing
`new Date('2026-02-30T00:00:00')`, setting the time to 23:59:59.999 and serializing the result. This consumer needs the
form to reject malformed text before it reaches the conversion.

### What already works, and where the gap is

Checked the workspace baseline (Clarity 18.4.0) and repeated the probes with the published 18.5.1 packages on Angular
21.2.25 using an en-US Angular TestBed host in jsdom. Results were identical. The first row uses a standalone binding
(no form control); the other rows use a separate reactive input in Clarity text mode with `min="2026-12-01"` and
`max="2026-12-31"`. For typed input, focus the field, enter the text, dispatch input/change, then blur and inspect both
the displayed text and the form control. These observations are not a browser UX test.

| Probe                                       | Observed in UTC, America/Los_Angeles and Asia/Shanghai                                                                                                                                                                                                                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bind the string `2026-12-01` to `[clrDate]` | Displays December 1 in UTC and Shanghai, **November 30 in Los Angeles**. The [string setter](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/date-input.ts) constructs a JS Date before reading its local fields.                                                                    |
| Enter `12/01/2026` or `12/31/2026`          | Both valid. The form holds the display string, not an ISO calendar date. November 30 and January 1 of the following year produce `min` and `max` respectively.                                                                                                                                                                   |
| Enter `02/30/2026` or `bogus`               | Both remain visible and become the form value, with no control errors. Clarity's [single-date validator](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/date-input.validator.ts) checks bounds only for parsed dates. An error container alone cannot signal a missing parse error. |

The
[Clarity 18.5.1 guide](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/GUIDE.md)
documents two distinct bindings: a localized string for Angular forms, or a Date object for `[(clrDate)]`. The ISO
string probe tests a shortcut, not a zone shift in the documented Date-object binding. The guide also explicitly leaves
unparseable text to a caller-supplied validator. Upgrading alone therefore does not supply the proposed contract.

### Standards and library decisions for this field

Sources checked December 10, 2026.

| Reference                                                                                                                                                                                                                                                                                               | Behavior                                                                                                                                              | Decision for the date-only field                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| WHATWG HTML [date syntax](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#dates) and [date input](<https://html.spec.whatwg.org/multipage/input.html#date-state-(type=date)>)                                                                                                          | A Gregorian date has no time zone. Native inputs expose a valid date string or an empty value and use constraint validation for bad input and bounds. | Adopt strict calendar-day validation and inclusive bounds. Prefer native inputs when browser-managed editing is sufficient. The proposed four-digit year syntax is a subset of HTML date syntax. |
| Angular [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor) and [Validator](https://angular.dev/api/forms/Validator#registerOnValidatorChange)                                                                                                                                   | The value accessor bridges form values and interaction state. A synchronous validator can request revalidation when its inputs change.                | Use the validator change callback when draft validity or bounds change, including when the committed day stays the same.                                                                         |
| [Clarity 18.5.1 datepicker guide](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/GUIDE.md)                                                                                                                                                                 | The picker supplies localized display, selection and inclusive limits. The caller provides parse validation.                                          | Reuse picker interaction and bounds through supported public APIs if the proposed value and validation contract can be preserved.                                                                |
| Angular Material [date adapter](https://github.com/angular/components/blob/main/src/material/datepicker/datepicker.md#choosing-a-date-implementation-and-date-format-settings) and [input validators](https://github.com/angular/components/blob/main/src/material/datepicker/datepicker-input-base.ts) | The adapter sets the value representation and parse/display formats. Parse, min and max have separate errors.                                         | Keep parsing, display and form serialization separate. Expose distinct errors on the owning form.                                                                                                |
| [NG-ZORRO DatePicker](https://ng.ant.design/components/date-picker/en#api)                                                                                                                                                                                                                              | The model uses `Date` values and `nzFormat` controls the display format.                                                                              | Adopt the separation between model and display. Use a calendar-day string for this field's model.                                                                                                |
| [React Aria DatePicker](https://react-aria.adobe.com/DatePicker)                                                                                                                                                                                                                                        | A `CalendarDate` can represent a selected day with locale-aware display.                                                                              | Keep the calendar-day string independent of display locale and time zone.                                                                                                                        |
| WAI-ARIA APG [date picker example](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/)                                                                                                                                                                                   | The input has an associated format hint and the picker defines keyboard operation and focus restoration.                                              | Verify those outcomes in the Clarity interaction. Retain its keyboard and overlay behavior.                                                                                                      |

The existing [dateRangeValidator](../../../libs/ngx-lift/src/lib/validators/date-range.validator.ts) supports inclusive
comparisons for calendar days it can represent with a local `Date`. In Pacific/Apia, constructing a local `2011-12-30`
rolls forward to December 31. Its round-trip check rejects that conversion with `invalidDate` for a control value and
`TypeError` for a configured bound. The proposed field needs calendar-day validation independent of local `Date`
representability. It also owns localized draft parsing and display. A second public range validator or calendar grid
would duplicate existing capabilities.

### Proposed contract for review (not an export)

| Proposed symbol                                     | Added value                                                                                                          | Admission decision                                                                                                            |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `DatePickerComponent` (`cll-date-picker`, clr-lift) | Keeps a localized draft separate from the nullable calendar-day value and exposes parse failures to the owning form. | Pending. Demonstrate public Clarity composition for the acceptance cases before approving the API. Use existing dependencies. |

- **Write and submit:** a typed Angular 21 form binds `string | null` (a Gregorian `YYYY-MM-DD` with a positive
  four-digit year, or no date). Typing or picking the same valid day commits the same string in every zone. Do not parse
  that string as an instant or derive it by slicing a local date's UTC serialization.
- **Invalid draft:** after a valid December 1, typing February 30 leaves the text visible and the last committed day
  unchanged. The parent control becomes invalid even though its value did not change. Update validity during editing so
  pressing Enter while the field still has focus cannot submit the previous day. Show an associated localized parse
  error on blur or attempted submit. A corrected day clears the parse error. Clearing commits null and lets the parent's
  required validator decide. Reset discards the draft.
- **Bounds:** min and max are calendar dates; equality is valid, including min = max. A parsed but out-of-bounds day
  stays visible as the canonical form value with a bounds error (no clamping); changing a bound revalidates it without
  changing its value. Consumers submit only valid forms.
- **Before API approval:** verify that public Clarity inputs, outputs and native input events suffice for both typed
  entry and picker selection. A null date output alone cannot distinguish clear from malformed text. Confirm locale
  parsing, error association, touch and focus on picker dismissal, and reset under the
  [shared forms contract](forms-compatibility-design-spec.md). Revisit the design if the public APIs cannot preserve
  these semantics.
- **Runtime language switching:** Clarity
  [initializes date locale data from `LOCALE_ID`](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/providers/locale-helper.service.ts)
  while the demo configures its switchable UI language separately from that token. Switch a mounted field from en-US to
  a day-first locale. Verify its format hint, picker labels and messages, and keep focus, the committed day and any
  invalid draft intact. Correct the draft using the new format and verify the submitted day. If public APIs cannot
  support this flow, settle the behavior during API review.
- **Cases that could rule out composition:** Clarity
  [selects native input on narrow mobile devices](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/providers/datepicker-enabled.service.ts).
  Exercise this mode with a mobile user agent and viewport. Check whether native `validity.badInput` can distinguish a
  partial edit from a deliberate clear before treating an empty native value as null. An incomplete edit must not clear
  the committed date. Agree on the browser-managed behavior if the browser hides the draft. Also round-trip the skipped
  local day above and years such as 0099 and 0500: Clarity’s
  [year parser](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/utils/date-utils.ts)
  expands or rejects these years. If exact round trips are impossible, explicitly narrow the supported domain before API
  approval. Reject unsupported input without changing it to another day.
- **Acceptance for the slice:** repeat the round trip, invalid → corrected → cleared, reset and inclusive-bound cases
  with a real form in Chromium, Firefox and WebKit. Include an Enter submission with an invalid draft while the field
  retains focus. Assert that the form is invalid, no save request is sent, and the parse error appears. Cover UTC, a
  positive and a negative offset, and day-first and month-first locales, including the mounted locale switch. Verify the
  field label, format hint, picker button names, required/parse/min/max messages, keyboard dismissal, restored focus and
  error announcements under the [accessibility and language contract](../../guides/accessibility-and-localization.md).
  The browser and independent language checks are planned acceptance.

## Background

Temporal entry and calendar display need explicit value, locale and time-zone contracts before implementation.

## Goals

- G1: Users enter dates/times and bounded ranges with clear keyboard, parsing and validation behavior.
- G2: Applications preserve date-only meaning and explicitly choose a zone for instants.
- G3: Developers reuse date logic for a calendar view while keeping event visualization separate from value entry.
  Terminology: a calendar date has no time zone; a wall time has no date; an instant identifies one point in time.

## Non-Goals

### Not now

recurrence rules, scheduling engines, drag/drop events, non-Gregorian calendar systems, quarter/week pickers, or parsing
arbitrary natural language. Month/year shortcuts can follow actual consumer demand.

### Outside this API

backend scheduling, business holidays, authorization and server validation.

## Industry evidence and current gaps

| Reference                                                                          | Behavior to learn from                                        | Proposed decision                                                                                           |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [NG-ZORRO DatePicker](https://ng.ant.design/components/date-picker/en)             | Range input, time selection, disabled dates/times and presets | Build on explicit value types; retain Clarity styles                                                        |
| [NG-ZORRO TimePicker](https://ng.ant.design/components/time-picker/en)             | Time-only selection and configurable steps                    | Provide a standalone time control before composing date-time                                                |
| [Material datepicker](https://material.angular.dev/components/datepicker/overview) | Range forms, adapters, locale and min/max                     | Separate display/parser concerns from serialized values                                                     |
| [React Aria DatePicker](https://react-aria.adobe.com/DatePicker)                   | Distinct calendar/zoned values and accessible interaction     | Require an explicit zone when choosing an instant                                                           |
| [NG-ZORRO Calendar](https://ng.ant.design/components/calendar/en)                  | Full/card views and date-cell content                         | Keep a bounded calendar view separate from recurrence/event editing                                         |
| Installed Clarity date input                                                       | Existing visual/form foundation                               | Verify public date composition before replacing it; it does not itself establish our full temporal contract |

## Use cases and acceptance

| ID  | Task                                   | Expected outcome and recovery                                                                       |
| --- | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| T1  | Enter an expiration date               | Date remains the same across browser time zones; typed invalid text stays visible with error        |
| T2  | Pick a daily wall time                 | Locale 12/24-hour presentation, canonical time-only value, no invented date                         |
| T3  | Schedule a one-time operation          | Select date then time and zone; store an unambiguous instant with the chosen zone                   |
| T4  | Filter by start/end dates              | Inclusive date endpoints and start <= end; partial entry stays draft until complete                 |
| T5  | Limit a maintenance interval           | Explicit instant min/max and disabled times; runtime constraint changes revalidate without clamping |
| T6  | Navigate a monthly operations calendar | Request the visible interval; distinguish selected date, visible month and events                   |
| T7  | Enter a DST gap/overlap                | Reject nonexistent local time; require explicit disambiguation for a repeated wall time             |

## Developer learning journey and pedagogy plan

Prerequisites: Angular 21 forms and date-only versus time-only versus zoned-instant terminology.

| Reader task                     | Learning outcome                                           | Destination / working example                  |
| ------------------------------- | ---------------------------------------------------------- | ---------------------------------------------- |
| Enter one date or time          | Keep serialized values stable and explain invalid drafts   | This spec, proposed picker examples            |
| Choose a range or zoned instant | Resolve ordering, constraints and DST ambiguity explicitly | This spec, proposed range/calendar cases T1–T7 |

Validation and delivery: All tutorials are planned. Parser/time-zone/API decisions precede compiled form examples, DST
regressions and real browser acceptance. The public API and behavior sections below own exact options and limitations;
examples introduce them after the first task.

## Public API and examples

Prefer separate controls with narrow types over one mode input returning a large union: `DatePickerComponent` /
`cll-date-picker`: ISO date `string | null` (`YYYY-MM-DD`); `TimePickerComponent` / `cll-time-picker`: ISO wall time
`string | null` (`HH:mm:ss`); `DateTimePickerComponent` / `cll-datetime-picker`:
`{instant: string; timeZone: string} | null`, instant in UTC ISO format; `DateRangePickerComponent` /
`cll-date-range-picker`: `{start: string; end: string} | null`, both dates. Review a separate date-time range control
after these contracts; do not overload date ranges with instant values.

Shared inputs: `label`, appropriately typed `min`/`max` (inclusive), `readonly`, and optional domain disabled-date/time
predicates. Time control proposes `minuteStep=1`, `secondStep=1`; hidden seconds commit `00` rather than retain
invisible data. Date-time zone must be supplied explicitly; never silently use the browser's zone. `Intl` handles
display; parser rules, accepted localized input and DST conversion need an explicit reviewed adapter/implementation
choice.

```typescript
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DatePickerComponent, TimePickerComponent, DateTimePickerComponent, DateRangePickerComponent} from 'clr-lift'; // proposed

@Component({
  imports: [
    ReactiveFormsModule,
    DatePickerComponent,
    TimePickerComponent,
    DateTimePickerComponent,
    DateRangePickerComponent,
  ],
  template: `
    <cll-date-picker label="Expiry" min="2026-10-15" [formControl]="expiry" />
    <cll-time-picker label="Daily start" [formControl]="start" />
    <cll-datetime-picker label="Run once" timeZone="Asia/Shanghai" [formControl]="runAt" />
    <cll-date-range-picker label="Report dates" [formControl]="range" />
  `,
})
export class TemporalExample {
  readonly expiry = new FormControl<string | null>(null);
  readonly start = new FormControl<string | null>('09:00:00');
  readonly runAt = new FormControl<{instant: string; timeZone: string} | null>(null);
  readonly range = new FormControl<{start: string; end: string} | null>(null);
}
```

## Behavior and architecture

Date-only values must not round-trip through `new Date('YYYY-MM-DD')` as an implicit local date. Time-only ranges
crossing midnight need a separate domain rule. Out-of-range values remain visible and invalid; do not silently reorder
or clamp. Parse drafts and incomplete ranges remain inside the control until a valid commit; parse/required errors still
reach the owning form. Clearing yields null. Reset discards draft state. Invalid min > max is a reported configuration
error. Date-range API endpoints are inclusive; converting to an exclusive backend filter belongs to the caller.

### Calendar view

Propose `CalendarComponent` / `cll-calendar`: optional selected value `string | null` (date), `viewDate` for visible
month, `events` for the visible interval, and `visibleRangeChange` to request new data. Navigation does not select a
date. An event has stable ID, title and date/instant data; the application maps instants into the supplied display zone.
No recurrence expansion or hidden background polling. Loading/error views are separate from day selection.

```html
<!-- Proposed; import CalendarComponent. fetchEvents is owned by the host application. -->
<cll-calendar [events]="events()" [viewDate]="month()" (visibleRangeChange)="fetchEvents($event)" />
```

## Clarity, accessibility, and localization

Use Clarity date containers and tokens, localized month/day names, locale week start, RTL, compact/light/dark and
accessible grid navigation. Support typed entry as well as picking. Give range endpoints separate names; announce
invalid times and restore input focus on dismissal. No trap when tabbing through a nonmodal calendar. Every value
control has the Angular 21 [form demos](forms-compatibility-design-spec.md). Calendar form integration applies to date
selection; display-only event navigation works without binding a form. Playground examples cover T1–T7, presets,
keyboard entry, min/max, disabled days/times, partial ranges, reset, UTC and DST zones, all supported languages.

Unit/type tests cover leap years, month ends, boundary equality, invalid dates, locale parsing, date-only zone
invariance, DST gaps/overlaps, constraints changing and round trips. Three-browser E2E covers keyboard/pointer entry,
errors, focus, form submission, runtime locale and zone changes. Calendar bounds work to the visible grid and collapses
excess events into an accessible per-day list; measure 10,000 supplied events and ensure hidden events do not create
unbounded DOM. Deliver date/time → date-time → date ranges → date-time ranges if approved → calendar, with shared
private date logic. Pending: exact value types, time-zone conversion dependency, locale parser, DST UX, range
confirmation and calendar demand. No controls, parser/DST spike, measurements, or new tests are delivered by this
document.

## Platform delivery requirement

Initial delivery supports Angular 21 ngModel, typed Reactive Forms, and Reactive Forms + `toSignalForm` where this
feature owns a value. Native signal-field integration is deferred until the platform upgrade, then required under the
[shared forms contract](forms-compatibility-design-spec.md). Display-only surfaces and form containers have no field
value of their own. This requirement does not make proposed exports available.

## Terminology

A calendar date has no zone; a wall time has no date; an instant identifies one point in time. A partial range is a
draft, not a valid committed endpoint pair. A display calendar does not own a form value unless selection is enabled.

## Compatibility, rollout, and risks

Angular 21 CVA first; native fields required after the platform upgrade for every value picker/range and selectable
calendar. Intl formats values but is not a complete localized parser or DST conversion engine. Maintainers must approve
that dependency/adapter decision before promising zoned entry; no parser dependency is approved here.

## Review decisions and delivery

T1/T2/T4 cover G1; T3/T5/T7 cover G2; T6 covers G3. Review parser/DST behavior before date-time implementation. Ship
useful date/time controls independently; calendar demand and event shape remain pending. Form owners must be able to see
parse errors even when invalid drafts are withheld from committed values.

## Demo and validation plan

The use cases and validation requirements above are planned acceptance, not executed coverage. Each first-delivery use
case needs a working Clarity playground and focused state/browser tests before its status changes to Verified.

## Evidence

Checked against the current public exports and source at base `e4a43f9` on October 16, 2026. No proposed feature exports
or feature implementation exist; all feature demos/tests and measurements described here remain planned.
