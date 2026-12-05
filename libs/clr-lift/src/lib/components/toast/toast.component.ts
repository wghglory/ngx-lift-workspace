import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  NgZone,
  output,
} from '@angular/core';
import {ClarityIcons, timesIcon} from '@clr/angular/icon';
import {ClarityModule} from '@clr/angular';

import {TranslatePipe} from '../../pipes/translate.pipe';
import {ClrLiftI18nService} from '../../services/clr-lift-i18n.service';
import {multiply} from '../../shared/animation.const';
import {toastTranslations} from './toast.l10n';
import {ToastType} from './toast.type';

ClarityIcons.addIcons(timesIcon);

@Component({
  selector: 'cll-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
  imports: [ClarityModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(focusin)': 'focus(true)',
    '(focusout)': 'onFocusOut($event)',
    '(mouseover)': 'mouseOver(true)',
    '(mouseleave)': 'mouseOver(false)',
    '[animate.enter]': '"toast-enter"',
    '[animate.leave]': '"toast-leave"',
    '(animate.leave)': '$event.animationComplete()',
  },
})
export class ToastComponent implements AfterViewInit {
  private element = inject<ElementRef<HTMLElement>>(ElementRef);
  private destroyRef = inject(DestroyRef);
  private ngZone = inject(NgZone);
  private translationService = inject(ClrLiftI18nService);

  toastType = input<ToastType>('info');
  primaryButtonText = input('');
  secondaryButtonText = input('');
  manualClosable = input(true);
  timeoutSeconds = input(6); // auto close in 6s

  /**
   * Emit when toast is closed, either by an explicit action of clicking on the X
   * or after the auto close timeout. If the user clicked the X, the emission will be
   * a boolean true, otherwise false.
   */
  closed = output<boolean>();
  primaryButtonClick = output<void>();
  secondaryButtonClick = output<void>();

  disableAutoClose = false;
  private isHovering = false;
  private hasFocusWithin = false;
  private autoCloseTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.translationService.loadTranslationsForComponent('toast', toastTranslations);
    // Re-arm the auto-close timer whenever the timeout input changes; pending timers are
    // cancelled explicitly so a changed timeout can never fire the stale deadline.
    effect(() => {
      this.scheduleAutoClose(this.timeoutSeconds());
    });
    this.destroyRef.onDestroy(() => this.clearAutoCloseTimer());
  }

  ngAfterViewInit() {
    this.element.nativeElement.style.setProperty('--toast-height', `${this.element.nativeElement.offsetHeight}px`);
  }

  // If the user moves their mouse over the snack, disable auto-close
  mouseOver(over: boolean) {
    this.isHovering = over;
    this.disableAutoClose = this.isHovering || this.hasFocusWithin;
  }

  focus(focused: boolean) {
    this.hasFocusWithin = focused;
    this.disableAutoClose = this.isHovering || this.hasFocusWithin;
  }

  onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget;
    this.focus(next instanceof Node && this.element.nativeElement.contains(next));
  }

  close(userClosed = false) {
    this.closed.emit(userClosed);
  }

  private scheduleAutoClose(timeoutSeconds: number) {
    this.clearAutoCloseTimer();
    if (timeoutSeconds <= 0) return;
    // Time-based scheduling needs a timer primitive, not state: a signal cannot fire after N
    // seconds, so the deadline stays a `setTimeout` while all reactive state around it
    // (`timeoutSeconds`, close emission) flows through signals and outputs.
    this.autoCloseTimer = this.ngZone.runOutsideAngular(() =>
      setTimeout(
        () => {
          this.ngZone.run(() => {
            if (this.disableAutoClose) {
              this.scheduleAutoClose(timeoutSeconds);
              return;
            }
            this.close();
          });
        },
        timeoutSeconds * multiply(1000),
      ),
    );
  }

  private clearAutoCloseTimer() {
    if (this.autoCloseTimer !== undefined) clearTimeout(this.autoCloseTimer);
    this.autoCloseTimer = undefined;
  }
}
