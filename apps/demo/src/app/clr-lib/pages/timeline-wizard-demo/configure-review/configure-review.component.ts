import {KeyValuePipe} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {defer} from 'rxjs';
import {TimelineBaseComponent, TimelineWizardService, TranslatePipe} from 'clr-lift';

import {Deployment} from '../deployment.type';

@Component({
  selector: 'app-configure-review',
  imports: [KeyValuePipe, TranslatePipe],
  templateUrl: './configure-review.component.html',
  styleUrls: ['./configure-review.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfigureReviewComponent extends TimelineBaseComponent {
  private timelineWizardService = inject(TimelineWizardService);
  private http = inject(HttpClient);

  // Use defer so buildPayload reads the current wizard step data when Next is clicked.
  // The request emits a sent event before its response or failure.
  override next$ = defer(() => this.submitAPI());

  get operatorStep() {
    return this.timelineWizardService.getStepData<Pick<Deployment, 'operator'>>('operator');
  }
  get serviceStep() {
    return this.timelineWizardService.getStepData<Pick<Deployment, 'service'>>('service');
  }
  get runtimePropertiesStep() {
    return this.timelineWizardService.getStepData<Pick<Deployment, 'appProperties'>>('runtime-properties');
  }

  private submitAPI() {
    return this.http.get('https://randomuser.me/api', {
      ...this.buildPayload(),
      observe: 'events',
      reportProgress: true,
    });
  }

  private buildPayload() {
    return this.timelineWizardService.allStepsData.reduce(
      (accumulator, currentStep) => ({...accumulator, ...currentStep.data}),
      {},
    );
  }
}
