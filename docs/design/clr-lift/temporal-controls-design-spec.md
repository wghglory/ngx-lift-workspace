# Date, time, date-time, ranges, and calendar

Status: **Date-only, time-only and date-time slices API reviewed; remaining temporal controls Draft**. Owner: clr-lift
maintainers. Package: clr-lift. Updated December 14, 2026. Approval: the date-only native-input contract was approved on
December 13, 2026 at spec revision `3429a3c2`; the time-only `cll-time-picker` / `TimePickerComponent` contract on
December 13, 2026 at `7f179b80`; and the date-time `cll-datetime-picker` / `DateTimePickerComponent` contract on
December 13, 2026 at `462af143`. The date-time slice is implemented on this branch. Date-range, date-time-range and
calendar APIs remain pending.

## Applicable contracts

Temporal values, parsing/validation, CVA, calendar keyboard/focus and localization apply. Date-only, wall-time and
instant semantics are separate; visible-range requests need cancellation, not a scheduling engine.

## First slice: one calendar date

**Decision (2026-12-11). Reject the proposed `cll-date-picker` composition for the current contract.** The reviewed
downstream archive-retention editor preloads an expiry into a string form control, edits it with Clarity and a minimum
date, and converts the result to an end-of-day instant on save. The date field owns editing and validating one calendar
day. The application owns the cutoff time and zone. Range, time, zoned date-time, calendar views, presets and
disabled-day predicates remain outside this slice.

**API review (2026-12-13, spec revision `3429a3c2`). Approve the date-only input contract; no new clr-lift export.** The
native `<input type="date">` is the date-only field. It binds a `string | null` calendar-day value in Gregorian
`YYYY-MM-DD` form, exposes inclusive `min`/`max` bounds as calendar dates, and lets the owning Angular form carry
distinct parse/min/max errors. The browser supplies editing, the picker and localized display; the application owns
strict validation, commit timing and any end-of-day cutoff conversion. This resolves the native-versus-Clarity binding
decision: use the native input and read its string value when browser-managed editing suffices; a fixed-locale
application on Clarity may keep the documented `[clrDate]` binding only with an application-owned strict parse validator
and calendar-day conversion before submission. The Clarity composition is not admitted as a `cll-date-picker` export.
The requirements and acceptance cases under "Date-only acceptance criteria" are the accepted date-only acceptance
criteria; they scope the application's native-input composition and its form integration, not a clr-lift export. They
remain planned browser/language verification, not executed coverage. Other slices have their own review status below.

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

### Enter submission with a buffered date edit

A December 10, 2026 browser probe used Angular Forms 21.2.25, Angular Material 21.2.10 with its native date adapter, and
Clarity 18.4.0 and 18.5.1 in text mode. A Reactive Forms host started at December 15, 2026, with inclusive bounds
December 1–31. It pressed Enter on the focused input with November 30, January 1, or either bound in the editor. The
`ngSubmit` handler recorded a save only when the form was valid. Chromium, Firefox and WebKit agreed.

| Field                                                                                    | `updateOn: 'blur'`                                                                                                                                                                      | `updateOn: 'submit'`                                                                                                          |
| ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Angular Material date input                                                              | The control kept December 15 and the save guard accepted it, even with an out-of-bounds date visible.                                                                                   | Angular synchronized the edited value before `ngSubmit`. The adjacent dates produced min/max errors and both endpoints saved. |
| Clarity date input                                                                       | Enter updated the control to the displayed date. The adjacent dates produced min/max errors and both endpoints saved.                                                                   | The adjacent dates produced min/max errors and both endpoints saved.                                                          |
| Private canonical-text prototype using Angular's value accessor and validator interfaces | The validator reported the visible edit's min/max error before blur while the owner still held December 15. Enter blocked both out-of-bounds saves. A valid edit still waited for blur. | Errors blocked both out-of-bounds saves. Angular synchronized each valid endpoint before `ngSubmit`.                          |

The prototype also started with an out-of-bounds owner value and corrected the visible date to the lower bound. Enter
still blocked the old value in blur mode. In submit mode it saved the corrected date.

Follow [Angular Forms update timing](https://angular.dev/api/forms/AbstractControlOptions#updateOn) and use
[HTML implicit submission](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#implicit-submission).
Keep Material's separate parse, min and max errors and inclusive limits. A field-owned bounds error must account for the
visible edit while Angular buffers the value. Preserve blur timing and use `updateOn: 'submit'` when a host must save
the current valid edit on Enter before blur. Read validity and the payload from `ngSubmit`. The prototype verifies the
public Angular forms mechanism with canonical text. Clarity composition and localized acceptance still need their own
verification.

### Public API feasibility result

Checked Clarity 18.5.1 on Angular 21.2.25 in Chromium, Firefox and WebKit. The desktop probe used the documented
`[clrDate]` Date input, `(clrDateChange)` and native input events. It did not inject Clarity's internal services.

| Case                                                 | Observed result                                                                                                                                                                                                                                                                                                        |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop picker                                       | Selecting December 20 and applying emitted that day. Closing the picker with Cancel preserved the selection.                                                                                                                                                                                                           |
| Mounted language switch with a focused invalid draft | The app preference changed from en-US to fr-FR, and the mounted field kept its draft and focus. Its hint remained `MM/DD/YYYY`, and correcting the draft to `31/12/2026` emitted null. A fresh field created with French `LOCALE_ID` used `DD/MM/YYYY`.                                                                |
| Gregorian calendar-day round trip                    | The Date binding displayed year 0099 as 1999 and left the input blank for year 0500. A local Date for 2011-12-30 in Pacific/Apia was already December 31 when given to Clarity. The same day was preserved in UTC. An ordinary 2026 date was preserved in UTC, Los Angeles and Shanghai.                               |
| Narrow mobile mode                                   | Pixel 7 and iPhone 15 emulation selected a native date input. The complete edit exposed a canonical value. Clear read as empty with `badInput=false`; a partial keyboard edit read as empty with `badInput=true` without an additional input event in this probe. An input listener alone did not observe that change. |
| Native date-string alternative                       | In Pacific/Apia all three engines preserved 0099-12-15, 0500-12-15 and 2011-12-30 through the native input's `value` property and sanitized 2026-02-30 to empty. Native bounds accepted both endpoints and flagged the adjacent dates.                                                                                 |

Clarity
[reads the date locale at initialization](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/providers/locale-helper.service.ts)
and the
[documented datepicker API](https://github.com/vmware-clarity/ng-clarity/blob/v18.5.1/projects/angular/forms/datepicker/GUIDE.md)
has no equivalent of Material's public
[`DateAdapter.setLocale`](https://github.com/angular/components/blob/main/src/material/core/datetime/date-adapter.ts).
In the same browsers, Material 21.2.10 reformatted a mounted valid date from `12/15/2026` to `15/12/2026` via that API
while retaining the date and focus. This comparison covers valid-value formatting. Draft preservation is a separate
requirement.

The current composition fails admission on mounted locale changes and exact date representation. Use a native date input
and read its string value when browser-managed editing is sufficient. If Angular owns submission, check the input's
validity or apply equivalent form validation before saving. For a fixed-locale application on Clarity, use the
documented binding with an application-owned strict parse validator and calendar-day conversion before submission. Keep
cutoff calculation in the application. Reopen library admission if a consumer requires the stronger contract and a
public datepicker API can demonstrate it throughout the supported domain.

### Date-only acceptance criteria

- **Write and submit:** a typed Angular 21 form binds `string | null` (a Gregorian `YYYY-MM-DD` with a positive
  four-digit year, or no date). Typing or picking the same valid day commits the same string in every zone. Do not parse
  that string as an instant or derive it by slicing a local date's UTC serialization.
- **Invalid draft:** after a valid December 1, typing February 30 leaves the text visible and the last committed day
  unchanged. The parent control becomes invalid even though its value did not change. Update validity during editing so
  pressing Enter while the field still has focus cannot submit the previous day. Show an associated localized parse
  error on blur or attempted submit. A corrected day clears the parse error. Clearing commits null and lets the parent's
  required validator decide. Reset discards the draft.
- **Bounds:** min and max are calendar dates, and equality is valid, including min = max. A parsed out-of-bounds day
  stays visible and takes part in validation without clamping. Report the canonical day through the value accessor and
  let Angular apply the configured update timing. Revalidate when the visible edit or a bound changes, even while the
  parent still holds its previous value. Keep submission blocked while either the visible edit or the value the form
  would submit is out of bounds.
- **Public composition:** demonstrate typed entry and picker selection, mounted locale switching with draft and focus
  preservation, and mobile incomplete entry under the [shared forms contract](forms-compatibility-design-spec.md). Treat
  partial native input independently of a deliberate clear. Verify the usable date domain without silently substituting
  another day.
- **Acceptance for the slice:** repeat the round trip, invalid → corrected → cleared, reset and inclusive-bound cases
  with a real form in Chromium, Firefox and WebKit. Press Enter while the field retains focus with a malformed draft and
  with a parseable date immediately outside each bound. Under both blur and submit timing, assert that the owning form
  is invalid, no save request is sent, and the corresponding parse/min/max error appears. Correct the draft to a bound
  and confirm that the correct date saves after blur or on submit, according to the configured mode. Also verify that
  correcting a draft cannot submit a previously committed out-of-bounds date while the correction is buffered. Cover
  UTC, a positive and a negative offset, and day-first and month-first locales, including the mounted locale switch.
  Verify the field label, format hint, picker button names, required/parse/min/max messages, keyboard dismissal,
  restored focus and error announcements under the
  [accessibility and language contract](../../guides/accessibility-and-localization.md). The browser and independent
  language checks are planned acceptance.

## Second slice: one wall time

**API review (2026-12-13, spec revision `7f179b80`). Approve the time-only `TimePickerComponent` / `cll-time-picker`
contract; date-time, range and calendar controls remain Draft.** The reviewed field wraps a native `<input type="time">`
in a Clarity-styled composition: the browser supplies editing and its locale 12/24-hour presentation, and the owning
Angular form carries validation and commit timing. This review approves the time-only API only; it does not authorize
implementation, and the selector stays unavailable until the component is implemented and verified.

The decisions accepted for this slice are:

1. **Scope.** A docs/spec PR only; implementation is a later task with its own review and acceptance.
2. **Value.** `string | null`, a canonical wall time `HH:mm:ss` with no date and no zone. Hidden seconds commit `00`; no
   invisible seconds data is retained.
3. **Parsing.** Native `<input type="time">` plus Angular form validation, exposing range underflow, range overflow and
   step mismatch to the owning form. No parser dependency and no `Intl`-based parser: Intl is not a complete localized
   parser and no parser dependency is approved here.
4. **Composition.** A Clarity-styled wrapper around the native input using supported Clarity Angular tokens and a
   readonly clock suffix, modeled on the archived Clarity Core `CdsTime` as a design reference only; no CSS overlay of
   browser-specific internals.
5. **Steps and bounds.** `minuteStep` and `secondStep` (defaults 1) map to the native `step` attribute. `min`/`max` are
   inclusive, calendar-free time bounds; out-of-range values stay visible and invalid and are never clamped. An invalid
   `min > max` is a reported configuration error.
6. **Errors.** Distinct `parse`/`min`/`max`/`step` errors on the owning Angular form.
7. **Draft behavior.** A malformed edit stays visible and the last committed time is unchanged; the parent control is
   invalid during editing so Enter cannot submit the previous time. The error shows on blur or attempted submit, clears
   on correction, clearing commits null, and reset discards the draft. A partial edit (for example an incomplete
   `HH:mm`) is treated the same way during editing: it stays visible, holds the last committed time and keeps the
   control invalid, but shows no error message until blur or attempted submit. A deliberate clear commits null.
8. **Display.** Rely on the browser's locale 12/24-hour presentation of the native input; no explicit 12/24-hour format
   input.
9. **Seconds.** An explicit `showSeconds` option (default false) reveals seconds; `secondStep` applies when seconds are
   shown; hidden seconds commit `00`.
10. **Disabled times.** Domain disabled-time predicates are deferred to future scope; they are not part of the time-only
    approval. T5's disabled-times case concerns instants, not wall times.

The requirements and acceptance cases under "Time-only acceptance criteria" are the accepted time-only acceptance
criteria; they scope the time-only control and its form integration, not an export that is already available. They
remain planned browser/language verification, not executed coverage. The date-time, date-range, date-time-range and
calendar controls stay in Draft, and neither the approved date-only contract nor the rejected `cll-date-picker` decision
is changed by this review.

### Time-only acceptance criteria

- **Write and submit:** a typed Angular 21 form binds `string | null` in canonical `HH:mm:ss` wall-time form with no
  date and no zone. Typing or picking the same wall time commits the same string. With `showSeconds=false`, a typed
  `HH:mm` commits with seconds `00` rather than retaining invisible seconds. Do not parse the value as an instant or
  attach a date to it.
- **Bounds and steps:** `min` and `max` are inclusive calendar-free time bounds and equality is valid, including min =
  max. `minuteStep` and `secondStep` default to 1 and map to the native `step` attribute; `secondStep` applies only when
  `showSeconds` is true. An out-of-range or step-mismatched time (for example 08:45 under a 09:00–18:00 range in
  15-minute steps, 18:15 above the max, or 14:01 as a step mismatch) stays visible and takes part in validation without
  clamping or reordering. An invalid `min > max` is reported as a configuration error.
- **Distinct errors:** the owning form carries separate `parse`, `min`, `max` and `step` errors; a bounds failure
  surfaces the matching `min` or `max` error and a step mismatch surfaces `step`, so the form owner can tell them apart.
- **Invalid and partial drafts, and Enter:** after a valid committed time, a malformed edit stays visible and the last
  committed time is unchanged. The parent control becomes invalid during editing so pressing Enter while the field
  retains focus cannot submit the previous time; the `parse` error shows on blur or attempted submit and clears on
  correction. A partial edit (for example an incomplete `HH:mm`) is held the same way — visible, last committed time
  unchanged, control invalid — but shows no error message until blur or attempted submit; it is distinct from a
  deliberate clear, which commits null and lets the parent's required validator decide. Reset discards the draft.
- **Locale display:** the field relies on the browser's locale 12/24-hour presentation of the native input; there is no
  separate 12/24-hour format input, and the canonical value stays `HH:mm:ss` regardless of display locale.
- **showSeconds:** with `showSeconds=true` the seconds segment is available and `secondStep` applies; with the default
  false the seconds segment is hidden, hidden seconds commit `00`, and `secondStep` has no visible effect.
- **Acceptance for the slice:** repeat typed entry, inclusive bounds, step mismatch, the distinct
  `parse`/`min`/`max`/`step` errors, malformed and partial draft → corrected → cleared, Enter while the field retains
  focus, reset, locale 12/24-hour display, and both `showSeconds` modes with a real form in Chromium, Firefox and WebKit
  under both blur and submit update timing. Cover a non-UTC browser zone and both a 12-hour and a 24-hour locale, and
  verify the field label, accessible name, error messages and announcements under the
  [accessibility and language contract](../../guides/accessibility-and-localization.md), following the shared
  [forms contract](forms-compatibility-design-spec.md). These browser and independent language checks are planned
  acceptance, not executed coverage. This review introduces no parser dependency, approves no disabled-time predicates
  for the time-only slice, and does not authorize implementation.

## Third slice: date + time as one instant

**API review (2026-12-13, spec revision `462af143`). Approve the date-time `DateTimePickerComponent` /
`cll-datetime-picker` contract; date-range, date-time-range and calendar controls remain Draft.** The reviewed field
captures one wall date and time and commits a single UTC instant, leaving the choice of local or UTC interpretation to
the application. [PR #281](https://github.com/wghglory/ngx-lift-workspace/pull/281) shipped a native combined editor.
This corrective revision replaces it with a labeled native date field and a labeled native time field in one Clarity
form group. The owning Angular form continues to carry validation and commit timing through the root `clr-lift` export.
The dated API approval above records the scope of revision `462af143`.

- **Value and zone.** Bind `{instant: string; timeZone: string} | null`. Serialize `instant` in UTC using
  `Date.prototype.toISOString()`, including milliseconds and `Z`. The `timeZone?: "local" | "UTC"` input defaults to
  `"local"`. Store the browser zone resolved through `Intl.DateTimeFormat().resolvedOptions().timeZone` for a local
  edit, or `"UTC"` for a UTC edit. The component shows the active zone. For display, project a written instant into the
  active zone. A programmatic write or mode change never emits a user edit or rewrites the stored zone metadata. A mode
  change discards unresolved edits and reprojects the latest accepted value, including a value Angular is buffering.
  When reprojection changes validation, recompute and publish the new form status without emitting the unchanged value
  through `valueChanges`. Publish completion of pending control and ancestor validators through the same status channel.
  Angular owns validator execution and cancellation. Resolve the browser zone after hydration. Local mode renders an
  empty, non-editable editor until that zone is available.
- **Inputs.** Supply a visible `label` and optional `timeZone`, `min`, `max`, `readonly`, and `showSeconds`. Use Angular
  Forms to disable the control. `readonly` leaves the selected occurrence visible and prevents editing.
- **Bounds and errors.** Accept canonical UTC ISO strings for inclusive `min` and `max`. Show configured bounds in the
  active zone, with the UTC offset so overlap bounds remain distinguishable. Compare epoch milliseconds in the Angular
  validator. Native wall-time bounds cannot tell the two occurrences apart, so keep these bounds out of the native
  `min`/`max` attributes. A resolved candidate outside a bound stays visible and exposes `min` or `max`. A malformed or
  partial draft exposes `parse`. A gap or unresolved overlap exposes `{dst: {kind: "gap" | "overlap"}}` before a bounds
  comparison. A noncanonical bound or reversed bounds reports `{dateTimeConfig: true}`.
- **Scope.** The corrective PR updates the existing selector, demos and coverage. Date-range, date-time-range, calendar
  and domain disabled-date/time predicates remain outside the slice.

### Composed editing and precision

Use a fieldset and legend for the public label, visible localized Date and Time labels, and Clarity form styles and
icons. The pinned
[CdsTime element](https://github.com/vmware-clarity/core/blob/24e56ba2a337f8735873c379496eae2692679ed5/projects/core/src/time/time.element.ts)
supplies the pattern of a labeled native time input, clock suffix and status message. Its
[stories](https://github.com/vmware-clarity/core/blob/24e56ba2a337f8735873c379496eae2692679ed5/projects/core/src/time/time.stories.ts)
demonstrate grouped controls, compact layout and themed error/disabled states. Adopt that composition with the supported
Clarity Angular and UI packages. Keep the platform date and time affordances where the browser provides them, including
native segment editing and pickers. Use a decorative clock as a visual time cue. Preserve browser hit areas and keyboard
navigation. Do not copy the archived implementation’s browser-specific indicator overlay or add its package to the
runtime. Fields wrap at narrow widths and follow the surrounding direction and color scheme.

Read the normalized Gregorian date and time strings from the two inputs and resolve their combination in the active
zone. The calendar day is interpreted directly in that zone, without an intermediate UTC date conversion. The browser
controls locale-specific segment presentation. Missing fields and native `badInput` are an invalid draft; clearing both
fields or using the composite Clear action commits null. Read both fields on input, change, blur and submission and keep
an incomplete draft distinct from a deliberate clear. Show parse feedback after blur or attempted submission, and apply
the Clarity error treatment and `aria-invalid` only while the actionable message is visible. Link feedback to both
fields and to occurrence choices when relevant. Use a live status region for errors and announce changes to the interval
guidance.

Use `step="60"` and minute display by default. The optional boolean `showSeconds` uses the time-picker convention and
changes the step to one second. Fractional seconds and UTC suffixes never appear in the editors. Project written values
at display precision while retaining the exact instant and true overlap occurrence. Untouched form submission, writes,
and reprojection preserve the original seconds, milliseconds and stored zone. A real date or time change resolves the
new visible wall fields with seconds zero at minute precision and milliseconds zero at either precision. Choosing an
occurrence for an unchanged wall time changes its offset and preserves its existing wall precision. Changing precision
updates the display of an accepted value without emitting a user edit.

Assess editability across the entire inclusive interval in the active zone. Check wall-time ticks within each constant
UTC offset segment so gaps and repeated times respect the true instant bounds. Count a tick only when it round-trips
through the same wall-time resolver used for edits. If no editable minute fits and a whole second fits, explain how to
enable seconds. If no editable second fits, explain that the limits must be adjusted. The notice is associated with both
editors. An out-of-range edit uses this explanation in its existing error feedback and preserves the Angular `min` or
`max` error. A valid exact write remains valid and can be saved untouched.

Reject malformed and unrepresentable fields with `parse`, including impossible Gregorian dates, hour 24 and leap
seconds. Validate numeric components and use `Temporal.PlainDateTime.from(fields, {overflow: "reject"})` to reject
Gregorian rollover.

Use the named `Temporal` import from
[`@js-temporal/polyfill` 0.5.1](https://www.npmjs.com/package/@js-temporal/polyfill/v/0.5.1) in a private date-time
component adapter in both modes. Pin it as a direct runtime dependency of `clr-lift`, with its transitive JSBI
dependency resolved by the lockfile. This gives the supported browsers consistent conversion semantics. The dependency
uses the ISC license. Keep Temporal types behind the component API and use the package without patching globals. Use
browser `Intl` for localized hints and messages. No separate locale parser or bundled time-zone database is needed.
Native `Date` local conversion would choose an occurrence or shift a gap implicitly. `Intl` supplies formatting and the
zone identifier. The polyfill and JSBI 4.3.2 CommonJS files total about 44 KiB when gzipped separately. The
implementation PR measures the actual installed dependency and production bundle delta for an app using the picker, and
verifies that a build importing unrelated controls tree-shakes the adapter and polyfill.

Resolve the wall fields with
[`toZonedDateTime`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/toZonedDateTime)
using both `earlier` and `later`. Retain only results whose `toPlainDateTime()` round-trips exactly to the input.
Deduplicate by epoch milliseconds and sort chronologically. Zero matches means a gap, one means a unique instant (always
the case for a valid UTC wall time), and two means an overlap. Use each result’s actual UTC offset. This also handles
transitions with shifts other than one hour. For a written value, validate the canonical instant and project it into the
active zone using the same adapter. Report `parse` if the projected wall time cannot be represented by the native
editor, including years before 1 CE. Preserve seconds and milliseconds in the internal candidate and use the actual
projected offset to show which occurrence the model represents.

### Repeated local times

Show an inline, Clarity-styled radio group under the date-time editor when the draft has two candidates. Give it a
localized legend such as “This time occurs twice. Choose an occurrence.” List “Earlier (UTC−04:00)” and “Later
(UTC−05:00)” in chronological order using the actual offsets. For a new ambiguous draft both radios start unchecked,
even if only one fits the bounds. Announce the prompt on entry to the overlap state and associate it with the editor and
group. Leave focus where the user is editing. Use native Tab, arrow, Space and pointer behavior. Moving focus inside the
composite does not call `onTouched`. Keep the group visible while the same wall time is shown so the user can change the
choice. A programmatic write that projects into an overlap shows the matching choice without emitting a change.

Until the user chooses, keep the draft visible, withhold CVA `onChange`, and invalidate the owning form with the overlap
error. Notify Angular’s validator change callback as draft classification or constraints change. Choosing either radio
reports its resolved candidate through CVA. Angular owns the change, blur or submit timing. Revalidate against instant
bounds after the choice. A gap shows a localized error that asks the user to change the time and offers no radio group.
Changing the wall fields clears the old choice and reclassifies the draft. A deliberate clear commits null. Reset and
`writeValue` replace the draft. Switching mode, disabling or making the control readonly discards unresolved drafts and
removes their radios. Readonly preserves inspection of the displayed occurrence.

### Date-time acceptance criteria

- **Mode and precision.** In `America/New_York`, `2026-12-15T14:30` produces `2026-12-15T19:30:00.000Z` with zone
  `America/New_York` in local mode and `2026-12-15T14:30:00.000Z` with zone `UTC` in UTC mode. Write a value with
  nonzero seconds and milliseconds. Check minute and second displays, unmodified submission, exact reprojection and
  precision normalization on a genuine date or time edit. Verify model writes and mode switches produce no change event
  and preserve the stored instant.
- **Gap and recovery.** In New York, `2026-03-08T02:30` stays visible with `dst.kind = "gap"`, shows no radio group and
  blocks Enter from saving a previous instant. Correct it to `03:30` and verify `2026-03-08T07:30:00.000Z`.
- **Overlap and reset.** In New York, enter `2026-11-01T01:30`. Both choices start unchecked and the form has
  `dst.kind = "overlap"`. While focus is still in the editor, Enter cannot save the prior instant. Choose Earlier and
  Later in separate trials and verify `2026-11-01T05:30:00.000Z` and `2026-11-01T06:30:00.000Z` respectively, with the
  New York zone. A write of either instant selects the corresponding radio. Move to `01:45` and verify the choice
  resets. Repeat after clear, reset, mode switch and disable/re-enable. In `Australia/Lord_Howe`, `2026-04-05T01:45`
  gives offsets `+11:00` and `+10:30`, yielding `2026-04-04T14:45:00.000Z` and `2026-04-04T15:15:00.000Z`.
- **Bounds.** In the New York overlap, set `min` and `max` to `2026-11-01T06:30:00.000Z`. The group starts unchecked.
  Earlier produces `min` and Later is valid at equality. Move both bounds to `2026-11-01T05:30:00.000Z`. Earlier is
  valid at equality and Later produces `max`. Changing bounds revalidates without selecting a candidate, clamping, or
  rewriting the owner value.
- **Bounds between editable ticks.** In Shanghai, write `2026-11-01T05:30:20.456Z` when the inclusive bounds are
  `05:30:20.100Z` and `05:30:20.900Z` on the same day. An untouched save retains that instant. An edit to `13:30`
  reports `min`, and `13:31` reports `max`. Both explain that the limits must be adjusted even with seconds enabled.
  Widen the upper bound to `05:30:21.000Z` and verify that the minute editor now suggests enabling seconds and that
  `13:30:21` is selectable in seconds mode. Widen it to `05:31:00.000Z` and verify that the whole-minute endpoint is
  selectable and the guidance clears. At a spring gap, verify that the first post-transition instant is selectable at
  equality. In an overlap, check each occurrence independently against inclusive instant bounds.
- **Expanded-year boundary.** With both bounds set to `+275760-09-13T00:00:00.000Z` in Shanghai, the projected local
  time is outside the wall resolver's range. Both precision modes should suggest adjusting the limits while preserving
  the parse error. A bound of `+275760-09-12T16:00:00.000Z` round-trips to local midnight and is selectable at equality.
- **Forms and browser coverage.** Validate malformed dates, leap days, partial drafts, native clear, reset and repeated
  invalid-to-valid edits. Mark a malformed or partial draft invalid in the form immediately. On blur or attempted
  submit, reveal the parse message and its visual and accessible invalid state together. Recheck native validity on blur
  and submit even when a partial edit produced no input event. Invalid drafts block submission of an older value. When a
  host enables native constraint validation, the editor also reveals the localized parse message on `invalid`, before
  any submit event. In blur mode, focus movement into the radio group leaves the owner value buffered until focus leaves
  the composite. In submit mode, the parent sees the selected candidate through `ngSubmit` with Angular’s normal
  synchronization. Also verify immediate updates in change mode. Exercise `ngModel`, typed Reactive Forms and
  `toSignalForm` under the [forms contract](forms-compatibility-design-spec.md).
- **Accessibility and localization.** Run in Chromium, Firefox and WebKit with a non-UTC zone and both 12-hour and
  24-hour browser locales. Verify visible field label, active zone, accessible radio group and options, prompt and error
  announcements, focus order, keyboard and pointer operation, RTL and runtime language switch without losing draft,
  choice or focus. Translate the legend, occurrence labels, zone and bound hints, and error messages in every supported
  locale. Record automated checks, independent language acceptance and assistive-technology checks separately under the
  [accessibility and language contract](../../guides/accessibility-and-localization.md).

The date-time demo is available at `/clr-lift/components/date-time-picker`. It shows immediate updates with `ngModel`,
blur timing with a typed Reactive Form, and submit timing observed through `toSignalForm`. The blur example exposes mode
switching, a usable inclusive scheduling window with live bounds, clearing, readonly and disabled state. Normal output
shows localized dates, hours and minutes with a zone name. The immediate-update example adds seconds to its summary
while Show seconds is enabled. Serialization belongs in code examples. The blur example’s save handler focuses the Save
button before reading the form, so implicit submission leaves the picker and flushes the blur-buffered edit. The picker
reserves space for pending parse feedback so revealing it on blur keeps the pointer target in place. The picker supplies
localized active-zone and bound hints, the repeated-time legend and announcement, offset labels, and parse, gap, bound
and configuration messages. Each message is covered by the library's eleven locale dictionaries.

Conversion tests exercise Gregorian syntax, extended years, precision, gap/overlap detection and a non-hour transition.
Angular integration tests cover exact values, validation, bounds, reset, disabled/readonly, buffered values and guarded
submission. Playwright exercises the demo in Chromium, Firefox and WebKit, including keyboard choice and scoped light
and dark accessibility scans. The package verifier compiles a strict installed consumer and compares production bundles
with and without the date-time picker. With the Angular 21 production optimizer, adding the picker to a packed consumer
adds about 196 KiB minified (56 KiB gzip). The unrelated-control bundle contains neither the picker nor Temporal or
JSBI. The dependency tarballs total 850,092 bytes and occupy about 3.5 MiB extracted, including source and maps.
Independent language acceptance remains pending. The existing maintainer waiver applies to manual assistive-technology
assessment.

## Background

Temporal entry and calendar display need explicit value, locale and time-zone contracts before implementation.

## Goals

- G1: Users enter dates/times and bounded ranges with clear keyboard, parsing and validation behavior.
- G2: Applications preserve date-only meaning and interpret date-time entry in browser-local time or UTC.
- G3: Developers reuse date logic for a calendar view while keeping event visualization separate from value entry.
  Terminology: a calendar date has no time zone; a wall time has no date; an instant identifies one point in time.

## Non-Goals

### Not now

recurrence rules, scheduling engines, drag/drop events, non-Gregorian calendar systems, quarter/week pickers, or parsing
arbitrary natural language. Month/year shortcuts can follow actual consumer demand.

### Outside this API

backend scheduling, business holidays, authorization and server validation.

## Industry evidence and current gaps

### Clarity Core time input reference

Reviewed the archived VMware Clarity Core implementation on December 11, 2026.
[`CdsTime`](https://github.com/vmware-clarity/core/blob/24e56ba2a337f8735873c379496eae2692679ed5/projects/core/src/time/time.element.ts)
extends the shared form control, reuses input styles, and supplies a readonly clock suffix. Its
[stories](https://github.com/vmware-clarity/core/blob/24e56ba2a337f8735873c379496eae2692679ed5/projects/core/src/time/time.stories.ts)
use a native `input[type=time]` and show bounds, form messages, disabled state, compact layouts, and dark theme. The
browser supplies the editor and picker. The
[historic stylesheet](https://github.com/vmware-clarity/core/blob/24e56ba2a337f8735873c379496eae2692679ed5/projects/core/src/time/time.global.scss)
stretches a transparent WebKit picker indicator over the field.

Use the clock affordance, form layout, and visual states as references with the supported Clarity Angular tokens.
Evaluate a native time input with Angular form validation as the baseline. Preserve direct editing and keyboard access.
The old CSS overlay targets browser-specific internals. The archived package is a design reference. Evaluate a date-time
field separately using the existing Clarity date selector and the time field, with browser-local time by default and an
explicit UTC option.

### Time and date-time feasibility

Two existing consumers establish the form use cases. A custom restore form combines a date with a native time field. A
log-retention form uses a native local date-time field with application-owned bounds and step configuration.

A probe in Chromium, Firefox and WebKit used Angular Forms 21.2.25 and Clarity 18.5.1. With the native time field
configured for 09:00–18:00 in 15-minute steps, the browser reported range underflow for 08:45, range overflow for 18:15,
and a step mismatch for 14:01. Angular still received each string and reported no control errors. A Time Picker can add
value by exposing these constraints to the owning Angular form while preserving native editing and Clarity's form
appearance.

The same probe combined the Clarity date input and native time input in a browser set to America/New_York. On December
15, 2026, entering 14:30 yielded 19:30Z in local mode and 14:30Z in UTC mode. March 8 at 02:30 mapped to no instant, and
November 1 at 01:30 mapped to both 05:30Z and 06:30Z. A local date-time field must detect both states before committing
an instant. These probes informed the date-time design. They exercised feasibility for a composed editor. The native
date-time editor and radio group have their own planned acceptance in the third slice.

| Reference                                                                                            | Behavior to learn from                                                                                                                                                                                                                                    | Proposed decision                                                                                            |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [NG-ZORRO DatePicker](https://ng.ant.design/components/date-picker/en)                               | Range input, time selection, disabled dates/times and presets                                                                                                                                                                                             | Build on explicit value types; retain Clarity styles                                                         |
| [NG-ZORRO TimePicker](https://ng.ant.design/components/time-picker/en)                               | Time-only selection and configurable steps                                                                                                                                                                                                                | Provide a standalone time control before composing date-time                                                 |
| [Material datepicker](https://material.angular.dev/components/datepicker/overview)                   | Range forms, adapters, locale and min/max                                                                                                                                                                                                                 | Separate display/parser concerns from serialized values                                                      |
| [Angular Material timepicker (v21)](https://v21.material.angular.dev/components/timepicker/overview) | `matTimepicker` sets the time portion of a `Date` value as a `ControlValueAccessor` and `Validator`, reports `matTimepickerParse` and min/max errors, and composes with `mat-datepicker` over one value through a `DateAdapter` (v21, checked 2026-12-13) | Adopt distinct form errors and separate display/parse concerns; do not compose two fields over one JS `Date` |
| [Material Design 3 time pickers](https://m3.material.io/components/time-pickers/accessibility)       | Date and time pickers are specified as separate components; choosing 12-hour or 24-hour format is listed as a supported user action (checked 2026-12-13)                                                                                                  | Adopt separate composed date and time fields with browser-locale 12/24-hour display                          |
| [React Aria DatePicker](https://react-aria.adobe.com/DatePicker)                                     | Distinct calendar/zoned values and accessible interaction                                                                                                                                                                                                 | Keep calendar values separate from instants                                                                  |
| [NG-ZORRO Calendar](https://ng.ant.design/components/calendar/en)                                    | Full/card views and date-cell content                                                                                                                                                                                                                     | Keep a bounded calendar view separate from recurrence/event editing                                          |
| Installed Clarity date input                                                                         | Existing visual/form foundation                                                                                                                                                                                                                           | Verify public date composition before replacing it; it does not itself establish our full temporal contract  |

Material cross-check (December 13, 2026): Angular Material v21 ships an official `matTimepicker` that composes with
`mat-datepicker` over a single value through a shared `DateAdapter`, while Material Design 3 specifies date and time
pickers as separate components. The corrective revision composes two native fields around one zoned Angular value and
follows the browser’s locale for 12/24-hour presentation. The third slice specifies conversion and overlap interaction.

## Use cases and acceptance

| ID  | Task                                   | Expected outcome and recovery                                                                       |
| --- | -------------------------------------- | --------------------------------------------------------------------------------------------------- |
| T1  | Enter an expiration date               | Date remains the same across browser time zones; typed invalid text stays visible with error        |
| T2  | Pick a daily wall time                 | Locale 12/24-hour presentation, canonical time-only value, no invented date                         |
| T3  | Schedule a one-time operation          | Select a date and time in local time or app-configured UTC; store a UTC instant                     |
| T4  | Filter by start/end dates              | Inclusive date endpoints and start <= end; partial entry stays draft until complete                 |
| T5  | Limit a maintenance interval           | Explicit instant min/max and disabled times; runtime constraint changes revalidate without clamping |
| T6  | Navigate a monthly operations calendar | Request the visible interval; distinguish selected date, visible month and events                   |
| T7  | Enter a DST gap/overlap                | Reject nonexistent local time; require explicit disambiguation for a repeated wall time             |

## Developer learning journey and pedagogy plan

Prerequisites: Angular 21 forms and date-only versus time-only versus zoned-instant terminology.

| Reader task                 | Learning outcome                                           | Destination / working example                  |
| --------------------------- | ---------------------------------------------------------- | ---------------------------------------------- |
| Enter one date or time      | Keep serialized values stable and explain invalid drafts   | This spec, proposed picker examples            |
| Choose a range or date-time | Resolve ordering, constraints and DST ambiguity explicitly | This spec, proposed range/calendar cases T1–T7 |

The date-time demo includes compiled form examples, DST regressions and browser verification. The public API and
behavior sections below own exact options and limitations. The remaining tutorials are planned.

## Public API and examples

**Approved contracts.** A single calendar date is a native `<input type="date">` bound with Angular forms; it is not a
new clr-lift component or export (spec revision `3429a3c2`). The time-only control is `TimePickerComponent` /
`cll-time-picker`, a Clarity-styled wrapper around a native `<input type="time">`, with its API approved at spec
revision `7f179b80`. The date-time control is `DateTimePickerComponent` / `cll-datetime-picker`, a Clarity-styled
composition of native date and time inputs. Spec revision `462af143` records the original value API approval. The
time-only selector remains unimplemented. The `expiry` control in the first snippet below is the date-only API. The
date-range, date-time-range and calendar selectors and types described below remain proposed and unavailable; date-only,
time-only and date-time are the contracts approved so far.

```typescript
// Approved: a native date input, with no clr-lift import or export.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <label for="expiry">Expiry</label>
    <input id="expiry" type="date" min="2026-10-15" [formControl]="expiry" />
  `,
})
export class DateOnlyExample {
  readonly expiry = new FormControl<string | null>(null);
}
```

```typescript
// API reviewed at spec revision `7f179b80`; cll-time-picker is not implemented and will not compile today.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TimePickerComponent} from 'clr-lift'; // API reviewed; unavailable until implemented and verified

@Component({
  imports: [ReactiveFormsModule, TimePickerComponent],
  template: `
    <cll-time-picker
      label="Daily start"
      [formControl]="start"
      min="09:00"
      max="18:00"
      [minuteStep]="15"
      [showSeconds]="false"
    />
  `,
})
export class TimeOnlyExample {
  readonly start = new FormControl<string | null>('09:00:00');
}
```

The committed value is a canonical `HH:mm:ss` wall time with no date and no zone. With `showSeconds=false`, a typed
`09:00` commits as `09:00:00`; hidden seconds are never retained. `min`/`max` (inclusive), `minuteStep` (default 1),
`secondStep` (default 1, effective only when `showSeconds` is true) and `showSeconds` (default false) configure the
native bounds and `step`, and distinct `parse`/`min`/`max`/`step` errors are available on the owning form. Display uses
the browser's locale 12/24-hour presentation; there is no explicit format input and no parser dependency. A partial edit
holds the last committed time and keeps the control invalid until blur or submit; a deliberate clear commits null.
Domain disabled-time predicates are deferred and are not part of this approval.

```typescript
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DateTimePickerComponent} from 'clr-lift';

@Component({
  imports: [ReactiveFormsModule, DateTimePickerComponent],
  template: `
    <cll-datetime-picker
      label="Run once"
      [formControl]="runAt"
      timeZone="local"
      min="2026-12-15T09:00:00.000Z"
      max="2026-12-15T18:00:00.000Z"
    />
  `,
})
export class DateTimeExample {
  readonly runAt = new FormControl<{instant: string; timeZone: string} | null>(null);
}
```

The committed value is one UTC instant plus the zone used to enter it. `instant` is a UTC ISO 8601 string in
`toISOString()` form with milliseconds and `Z` (for example `2026-12-15T19:30:00.000Z`); `timeZone` is the resolved IANA
browser zone in the default `'local'` mode or the literal `'UTC'` in `'UTC'` mode. Both modes serialize the instant in
UTC. See the [third slice](#third-slice-date--time-as-one-instant) for instant bounds, validation and the local overlap
choice.

Prefer separate controls with narrow types over one mode input returning a large union. A single calendar date uses a
native input. The time-only contract is approved: `TimePickerComponent` / `cll-time-picker` binds ISO wall time
`string | null` (`HH:mm:ss`) with the options shown above. The date-time contract is approved: `DateTimePickerComponent`
/ `cll-datetime-picker` binds `{instant: string; timeZone: string} | null`, a UTC instant plus its resolved or
configured zone, with the options shown above. The remaining proposals are `DateRangePickerComponent` /
`cll-date-range-picker`: `{start: string; end: string} | null`, both dates. Review a separate date-time range control
after these contracts; do not overload date ranges with instant values.

Shared inputs: `label`, appropriately typed `min`/`max` (inclusive) and `readonly`; for proposed controls only, optional
domain disabled-date/time predicates. The approved time control sets `minuteStep=1` and `secondStep=1` (both mapping to
the native `step`), uses `showSeconds=false` by default, and commits hidden seconds as `00` rather than retaining
invisible data; `secondStep` applies only when seconds are shown. Domain disabled-date/time predicates stay outside both
approved controls. The date-time control exposes the two interpretation modes described in the third slice.

**Proposed and unavailable (not exported; will not compile).** The date-range contract below documents a planned
selector only. See the approved date-only, time-only and date-time examples above.

```typescript
// Proposed and unavailable: this clr-lift component is not exported and will not compile.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {DateRangePickerComponent} from 'clr-lift'; // proposed, unavailable

@Component({
  imports: [ReactiveFormsModule, DateRangePickerComponent],
  template: ` <cll-date-range-picker label="Report dates" [formControl]="range" /> `,
})
export class ProposedTemporalExample {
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
unbounded DOM. Time and date-time are reviewed; review date ranges, date-time ranges and calendar independently, in that
order. Revisit date-only admission when a public integration can satisfy the requirements above. Pending: remaining
value types for the Draft controls, range confirmation and calendar demand. Control implementation, measurements and
acceptance evidence belong in the delivery PRs.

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
calendar. Date-time conversion uses the private Temporal adapter specified above and depends on the runtime time-zone
data. The implementation PR records bundle cost and verifies the production build and three-browser behavior.

## Review decisions and delivery

T1/T2/T4 cover G1. T3/T5/T7 cover G2. T6 covers G3. The date-time implementation follows the merged third-slice
contract. Calendar demand and event shape remain pending. Form owners must be able to see parse errors even when invalid
drafts are withheld from committed values.

## Demo and validation plan

See the date-time slice for its demo and verification mapping. Other first-delivery use cases need a working Clarity
playground and focused state and browser tests before their status changes to Verified.

## Evidence

Checked against the current public exports and source at base `e4a43f9` on October 16, 2026, and re-checked absent at
revisions `3429a3c2`, `7f179b80` and `462af143` on December 13, 2026 (the docs-only PRs #277, #278 and #279 added none).
The date-only API review was recorded on December 13, 2026 against spec revision `3429a3c2` using the feasibility
evidence from PR #277; the time-only API review was recorded on December 13, 2026 against spec revision `7f179b80` using
the archived Clarity Core and native time-input feasibility evidence above; and the date-time API review was recorded on
December 13, 2026 against spec revision `462af143` using the DST feasibility evidence above plus the Angular Material
v21 timepicker and Material Design 3 cross-check recorded under "Industry evidence and current gaps". No browser or
human acceptance was run for those API reviews. The approved date-only contract requires no new export. The time-only
selector remains unavailable until implemented and verified.
