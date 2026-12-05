# clr-lift RxJS → signals migration assessment (2026-12)

Goal: migrate clr-lift from Observable/RxJS to signals where possible without regression, following the `ToastService`
pattern merged in PR #272 (plain `signal` state shared directly, `asReadonly()` for derived reads, `AsyncPipe` removed
from templates).

## Survey result

Production (non-spec) RxJS usage in `libs/clr-lift/src` is confined to six files. Each was assessed for whether signals
can replace it without breaking public contracts or third-party observable APIs.

## Migrated

### `idle-detection` component

`open$`/`countdown$` observables consumed via `AsyncPipe` are now the public `open` and `countdown` signals built with
`toSignal` over the same internal pipeline. Template bindings and runtime behavior are unchanged; specs now read the
signals. The underlying `IdleDetectionService` (ngx-lift) remains observable-based — that is a ngx-lift public API, out
of scope here.

### `timeline-wizard` component

The Next button bound `(next$ | async)?.isLoading === true`; it now binds the new `nextState` signal (`toSignal` over
the same `next$` pipeline). `next$` itself remains the public transition stream, and step components keep overriding
`TimelineBaseComponent.next$` — that override contract is documented in the README, demo pages, and all 11 locales, so
changing it would be a breaking API change, not a regression-free migration.

## Deliberately kept on RxJS

| Location                               | Reason                                                                                                                                                                                                                                                                                          |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `operators/dg-state.operator.ts`       | Exported, documented public RxJS operator (`dgState()`); consumers pipe it into observable streams by design. A signal-based equivalent would be new API requiring the component development workflow.                                                                                          |
| `timeline-base.component.ts` (`next$`) | Public step-component contract: subclasses override `next$` with observables (HTTP calls, streams). Signals cannot express "cancel and re-run per Next click" semantics without redesigning the contract.                                                                                       |
| `datagrid-selection.component.ts`      | Subscribes to third-party observable outputs: Clarity `grid.customSelectAll`, `row.selectedChanged`, Angular forms `ngSubmit`/`control.events`. These APIs are observable-based; a `Subscription` is the correct tool. Component state is already managed imperatively for DOM synchronization. |
| `key-value-control.component.ts`       | Same: subscribes to Angular forms `control.events` (`TouchedChangeEvent`) and `ngSubmit`. Component state is already signal-based.                                                                                                                                                              |
| `tooltip.directive.ts`                 | Subscribes to the `closePopover` output of its own dynamically created tooltip component; `output()` is the idiomatic Angular event API and not an Observable/RxJS state-holder.                                                                                                                |

## Rule of thumb applied

- Component/service state that the library itself owns → signals (toast, idle-detection, timeline-wizard template
  state).
- Bridges to observable-based sources (Clarity, Angular forms, ngx-lift services) → keep RxJS; convert to signals at the
  boundary with `toSignal` where the template or public surface benefits.
- Public observable contracts consumed by callers (`dgState`, `next$`) → keep, to avoid breaking changes.

## Validation

- `nx test clr-lift`: 605/605 pass (43 files).
- `tsc --noEmit` for `tsconfig.lib.json` and `tsconfig.spec.json`: clean.
- `nx lint clr-lift`: clean.
- Workspace gates (typecheck/lint/test for clr-lift, demo, ngx-lift) recorded in the PR description.
