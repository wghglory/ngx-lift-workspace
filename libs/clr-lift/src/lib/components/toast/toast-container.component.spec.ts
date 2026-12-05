import {ComponentFixture, TestBed} from '@angular/core/testing';
import {By} from '@angular/platform-browser';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';
import {signal, WritableSignal} from '@angular/core';
import {vi} from 'vitest';

import {ToastService} from './toast.service';
import {CreatedToast} from './toast.type';
import {ToastContainerComponent} from './toast-container.component';

describe('ToastContainerComponent', () => {
  let component: ToastContainerComponent;
  let fixture: ComponentFixture<ToastContainerComponent>;
  let deleteToastSpy: ReturnType<typeof vi.fn>;
  let toastsSignal: WritableSignal<CreatedToast[]>;

  beforeEach(() => {
    deleteToastSpy = vi.fn();
    toastsSignal = signal<CreatedToast[]>([]);
    const spy = {
      deleteToast: deleteToastSpy,
      toasts: toastsSignal,
    };

    TestBed.configureTestingModule({
      imports: [ToastContainerComponent, NoopAnimationsModule],
      providers: [{provide: ToastService, useValue: spy}],
    });

    fixture = TestBed.createComponent(ToastContainerComponent);
    component = fixture.componentInstance;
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
    const toast: CreatedToast = {
      title: 'Test Title',
      description: 'Test Description',
      toastType: 'info',
      id: Symbol(),
    };

    toastsSignal.set([toast]);

    fixture.detectChanges();

    const deleteSpy = vi.spyOn(component, 'deleteToast');

    const toastComponent = fixture.debugElement.query(By.css('cll-toast'));
    toastComponent.triggerEventHandler('closed', null);

    expect(deleteSpy).toHaveBeenCalledWith(toast.id);
  });

  it('should call deleteToast on toast service when deleteToast is called', () => {
    const toastId = Symbol();

    component.deleteToast(toastId);

    expect(deleteToastSpy).toHaveBeenCalledWith(toastId);
  });
  it('notifies the configured callback after a toast closes', () => {
    const closed = vi.fn();
    const toast: CreatedToast = {title: 'Title', description: 'Description', toastType: 'info', id: Symbol(), closed};
    toastsSignal.set([toast]);
    fixture.detectChanges();
    fixture.debugElement.query(By.css('cll-toast')).triggerEventHandler('closed', false);

    expect(deleteToastSpy).toHaveBeenCalledWith(toast.id);
    expect(closed).toHaveBeenCalledOnce();
  });
});
