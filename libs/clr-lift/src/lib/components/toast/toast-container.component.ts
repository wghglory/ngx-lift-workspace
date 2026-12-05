import {ChangeDetectionStrategy, Component, computed, HostBinding, inject, input} from '@angular/core';

import {ToastComponent} from './toast.component';
import {ToastService} from './toast.service';
import {Toast} from './toast.type';

@Component({
  selector: 'cll-toast-container',
  templateUrl: './toast-container.component.html',
  styleUrls: ['./toast-container.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ToastComponent],
})
export class ToastContainerComponent {
  private toastService = inject(ToastService);

  timeoutSeconds = input(6); // auto close in 6s unless the toast provides its own timeout
  manualClosable = input(true); // close icon shows if true, use can click it. Otherwise auto close, no manual close
  topOffset = input(0);

  readonly toasts = this.toastService.toasts;
  protected readonly announcements = computed(() => {
    const latest = this.toastService.latestAnnouncement();
    return latest ? [latest] : [];
  });

  @HostBinding('style.top')
  @HostBinding('style.--toast-top')
  get top() {
    return 60 + this.topOffset() + 'px'; // 60 is Clarity header navigation height
  }

  // Important! Otherwise, all existing toasts will be re-rendered
  trackById(index: number, item: Toast) {
    return item.id;
  }

  deleteToast(id: symbol) {
    this.toastService.deleteToast(id);
  }
}
