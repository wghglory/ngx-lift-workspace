# Clarity component roadmap

Updated 2026-12-14. This document records the recommended component sequence only; it does not approve APIs or authorize
implementation. Release, security, acceptance and platform-upgrade work are tracked in GitHub issues and evidenced by PR
and CI artifacts. YAML viewer/editor work is paused.

## Recommended order

| Order | Deliverable                 | Why it comes here                                                                   | Exit condition                                                    |
| ----- | --------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1     | Date/time inputs and ranges | Broad scheduling/filtering value, but substantial locale/time-zone complexity       | Date-only/time/instant contracts and range behavior verified      |
| 2     | Drawer                      | Reusable details/edit surface once form and overlay behavior are settled            | Modal/nonmodal behavior and nested control focus verified         |
| 3     | Upload files                | Consumer-driven chunk lifecycle and non-modal progress surface with real demand     | Chunk lifecycle, minimize/restore and all-locale demo verified    |
| 4     | Cascader, then tree-select  | Specialized hierarchy selection; share only demonstrated common behavior            | Concrete hierarchy consumer and lazy-selection semantics approved |
| 5     | Calendar view               | Event visualization differs from a picker; no current scheduling-engine requirement | Named consumer and bounded visible-range loading contract         |

New value controls target Angular 21 first. Angular 22 and the Nx major upgrade are deferred and do not block component
delivery. Review the shared CVA contract and each feature API before implementation. Release fixes, security remediation
and remaining acceptance records remain independent.

The current date/time correctness increment includes the additive ngx-lift
[calendar-day arithmetic](design/ngx-lift/local-calendar-utilities-design-spec.md), approved on 2026-11-20 for the
existing date-range demo and downstream calendar-boundary consumers. This does not advance picker/calendar scope.

The date-only slice of the [temporal-controls spec](design/clr-lift/temporal-controls-design-spec.md) reached API review
on 2026-12-13 (spec rev `3429a3c2`): the native date-input contract is approved with no new clr-lift export. The
time-only slice reached API review on 2026-12-13 (spec rev `7f179b80`), and the date-time slice on 2026-12-13 (spec rev
`462af143`): the `cll-time-picker` / `TimePickerComponent` and `cll-datetime-picker` / `DateTimePickerComponent` APIs
are approved but not implemented, so both selectors remain unavailable until delivered. Date-range, date-time-range and
calendar controls stay Draft. The
[date-time slice](design/clr-lift/temporal-controls-design-spec.md#third-slice-date--time-as-one-instant) specifies
native wall-field parsing, a private Temporal conversion adapter and an explicit earlier/later choice for a repeated
local time. After [PR #280](https://github.com/wghglory/ngx-lift-workspace/pull/280) merges, the next PR implements that
contract and runs its planned acceptance checks. Domain disabled-date/time predicates remain outside the slice.

## Current baseline

- Workspace manifest: Angular 21.2.25, CDK 21.2.10, Nx and official Nx plugins 22.7.10, TypeScript 5.9.x.
- Installed Clarity 18.4.0 permits Angular/CDK `^21.1.0 || 22`; this is a peer declaration, not rendering evidence.
- `ngx-lift` 21.5.0 and `clr-lift` 21.4.0 are published. Their broad Angular peers are not proof of Angular 22 support.
- `toSignalForm(FormGroup)` exposes signals over Reactive Forms. It does not create an Angular Signal Forms `FieldTree`.
- `cll-key-value-inputs` retains its caller-owned `FormArray`; additive `cll-key-value-control` binds one immutable
  array through ngModel, typed Reactive Forms and `toSignalForm`.
- Clarity also supplies breadcrumbs, badges and labels. Compare its real behavior before adding equivalents.

## Platform decision

1. Keep the current Angular 21 / Nx 22 platform. New form controls support typed Reactive Forms and ngModel through CVA.
   Demonstrate the existing `toSignalForm(FormGroup)` facade as Reactive Forms integration. Do not add native Signal
   Forms dependencies or bindings in this phase. Ordinary Angular signals remain valid implementation tools.
2. Preserve the existing `cll-key-value-inputs` FormArray API. The additive `cll-key-value-control` is the approved
   coexistence shape; no breaking replacement is approved.
3. Revisit Angular 22 and Nx together in a separate platform PR. Select mutually supported pinned Angular, CDK, Nx,
   TypeScript, Node, packaging and test tooling versions using current official compatibility guidance. Recheck
   third-party peers and installed declarations before generating migrations.
4. After that upgrade, add native signal-field support to every new value control that is later approved: temporal
   inputs/ranges, cascader, tree-select and selectable calendar. File-reader and wizard form integration must also be
   reviewed during this sweep; the wizard hosts fields rather than being a field itself. The paused YAML work is not
   part of the sweep unless that decision is explicitly reversed.
5. Require native value/reset/disabled/readonly/touched/validation/pending and async cancellation tests, real form
   submissions, browser demos and strict installed consumers. Keep Angular 21 CVA behavior until an explicit supported
   version/release decision replaces it. A CVA alone does not establish native signal-field support.

The [forms contract](design/clr-lift/forms-compatibility-design-spec.md) owns the two phases and acceptance matrix.

## Specifications to review

| Area                                                 | Draft                                                                                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Shared form behavior and staged integration examples | [Forms compatibility](design/clr-lift/forms-compatibility-design-spec.md)                                                             |
| Repeating key/value fields                           | [Key/value inputs](design/clr-lift/key-value-inputs-design-spec.md)                                                                   |
| YAML viewer/editor (paused draft)                    | [YAML editor](design/clr-lift/yaml-editor-design-spec.md)                                                                             |
| Date, time, date-time, ranges, and calendar          | [Temporal controls](design/clr-lift/temporal-controls-design-spec.md) — Draft; date-only, time-only and date-time slices API reviewed |
| Deep folder navigation                               | [Breadcrumbs](design/clr-lift/breadcrumb-design-spec.md)                                                                              |
| Cascader and tree-select                             | [Hierarchical selection](design/clr-lift/hierarchical-selection-design-spec.md)                                                       |
| Datagrid selection form control                      | [Native grid selection](design/clr-lift/datagrid-selection-design-spec.md)                                                            |
| Details and edit panels                              | [Drawer](design/clr-lift/drawer-design-spec.md)                                                                                       |
| Upload files                                         | [Upload files](design/clr-lift/upload-design-spec.md)                                                                                 |

## Delivery policy

Each feature moves through **Draft → API reviewed → Implementing → Verified → Released**. Record approval and the spec
revision it covers; a draft example is not an available export. Changes to approved behavior return to API review. Use
the [template](design/templates/component-design-spec.md) and [workflow](design/component-development.md).

Review API examples first, then behavior, then implementation. Calendar reuses date logic without turning the picker
into a scheduling product. No dates or engineering estimates are promised before feature API review. Each implementation
increment must build and have useful tests; keep migration, new controls and Postgres integration independently
reviewable.

## Current validation boundary

Other proposed controls remain drafts; YAML work is paused. Installed Angular 22 consumers and dedicated large-scale
performance measurements remain separate work. Automated checks, human acceptance, CI, merge and publication are
recorded separately in the PR, workflow runs and release evidence.
