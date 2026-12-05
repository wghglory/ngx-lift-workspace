import {InteractivityChecker} from '@angular/cdk/a11y';
import {TestBed} from '@angular/core/testing';
import {provideNoopAnimations} from '@angular/platform-browser/animations';
import {IdleDetectionService} from 'ngx-lift';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {ClrLiftI18nService} from '../../services/clr-lift-i18n.service';
import {MockClrLiftI18nService} from '../../services/clr-lift-i18n.service.mock';
import {IdleDetectionComponent} from './idle-detection.component';

describe('IdleDetectionComponent state across scopes', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [IdleDetectionComponent],
      providers: [
        IdleDetectionService,
        provideNoopAnimations(),
        {provide: ClrLiftI18nService, useClass: MockClrLiftI18nService},
        {provide: InteractivityChecker, useValue: {isFocusable: () => true}},
      ],
    });
  });
  afterEach(() => {
    TestBed.resetTestingModule();
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it('clears a previous modal and countdown when switching to a fresh scoped service', async () => {
    const fixture = TestBed.createComponent(IdleDetectionComponent);
    fixture.componentRef.setInput('idleDurationInSeconds', 1);
    fixture.componentRef.setInput('timeoutDurationInSeconds', 5);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(1000);
    fixture.detectChanges();
    expect(component.open()).toBe(true);
    expect(component.countdown()).toBe(5);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    fixture.componentRef.setInput('scoped', true);
    fixture.detectChanges();
    TestBed.tick();
    expect(component.open()).toBe(false);
    expect(component.countdown()).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
    fixture.destroy();
  });

  it('shows the current countdown when joining an already active shared service', async () => {
    const service = TestBed.inject(IdleDetectionService);
    service.setConfig({idleDurationInSeconds: 1, timeoutDurationInSeconds: 5});
    service.startWatching();
    await vi.advanceTimersByTimeAsync(2000);
    const fixture = TestBed.createComponent(IdleDetectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component.open()).toBe(true);
    expect(component.countdown()).toBe(4);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    fixture.destroy();
  });

  it('closes all shared modals when one consumer keeps the session active', async () => {
    const first = TestBed.createComponent(IdleDetectionComponent);
    const second = TestBed.createComponent(IdleDetectionComponent);
    for (const fixture of [first, second]) {
      fixture.componentRef.setInput('idleDurationInSeconds', 1);
      fixture.componentRef.setInput('timeoutDurationInSeconds', 5);
      fixture.detectChanges();
    }
    await vi.advanceTimersByTimeAsync(1000);
    for (const fixture of [first, second]) {
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();
    }
    first.componentInstance.keepMeSignedIn();
    for (const fixture of [first, second]) {
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
      fixture.destroy();
    }
  });
});
