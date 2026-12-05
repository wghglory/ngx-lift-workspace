import {ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {vi} from 'vitest';

import {ToastService} from './toast.service';
import {Toast} from './toast.type';
import {ToastContainerComponent} from './toast-container.component';

describe('ToastContainerComponent', () => {
  let component: ToastContainerComponent;
  let fixture: ComponentFixture<ToastContainerComponent>;
  let deleteToastSpy: ReturnType<typeof vi.fn>;
  let toastService: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToastContainerComponent, NoopAnimationsModule],
    });

    fixture = TestBed.createComponent(ToastContainerComponent);
    component = fixture.componentInstance;
    toastService = TestBed.inject(ToastService);
    deleteToastSpy = vi.spyOn(toastService, 'deleteToast');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set top offset in the style', () => {
    fixture.componentRef.setInput('topOffset', 10);
    fixture.detectChanges();

    const element = fixture.debugElement.nativeElement.querySelector('.toast-container');
    const elementHost = element.parentNode;
    expect(elementHost.style.top).toBe('70px'); // 60px (default) + 10px
  });

  it('should delete toast when closed', () => {
    const toast: Toast = {
      title: 'Test Title',
      description: 'Test Description',
      toastType: 'info',
    };

    const {id} = toastService.addToast(toast);

    fixture.detectChanges();

    const deleteSpy = vi.spyOn(component, 'deleteToast');

    const toastComponent = fixture.debugElement.query(By.css('cll-toast'));
    toastComponent.triggerEventHandler('closed', null);

    expect(deleteSpy).toHaveBeenCalledWith(id);
  });

  it('should call deleteToast on toast service when deleteToast is called', () => {
    const toastId = Symbol();

    component.deleteToast(toastId);

    expect(deleteToastSpy).toHaveBeenCalledWith(toastId);
  });
  it('notifies the configured callback after a toast closes', () => {
    const closed = vi.fn();
    const toast: Toast = {title: 'Title', description: 'Description', toastType: 'info', closed};
    const {id} = toastService.addToast(toast);
    fixture.detectChanges();
    fixture.debugElement.query(By.css('cll-toast')).triggerEventHandler('closed', false);

    expect(deleteToastSpy).toHaveBeenCalledWith(id);
    expect(closed).toHaveBeenCalledOnce();
  });

  it('adds fresh live-region content for an identical toast', () => {
    fixture.detectChanges();
    const region = fixture.nativeElement.querySelector('[aria-live="polite"]') as HTMLElement;
    const toast = {title: 'Saved', description: 'Changes saved'};
    toastService.success(toast);
    fixture.detectChanges();

    const observer = new MutationObserver(vi.fn());
    observer.observe(region, {childList: true, subtree: true});
    toastService.success(toast);
    fixture.detectChanges();

    const addedNodes = observer.takeRecords().flatMap((record) => Array.from(record.addedNodes));
    observer.disconnect();
    expect(addedNodes.some((node) => node.textContent?.trim() === 'Saved Changes saved')).toBe(true);
  });

  it('keeps the announcement unchanged when the newest toast is dismissed', () => {
    fixture.detectChanges();
    const region = fixture.nativeElement.querySelector('[aria-live="polite"]') as HTMLElement;
    toastService.success({title: 'Saved', description: 'Changes saved'});
    const warning = toastService.warning({title: 'Offline', description: 'Connection lost'});
    fixture.detectChanges();
    expect(region.textContent?.trim()).toBe('Offline Connection lost');

    toastService.deleteToast(warning.id);
    fixture.detectChanges();
    expect(region.textContent?.trim()).toBe('Offline Connection lost');
  });
});
