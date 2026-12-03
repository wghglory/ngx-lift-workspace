import {OrganizationService} from './organization.service';
import {queryResource} from 'ngx-lift';
import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ClarityModule} from '@clr/angular';
import {AlertComponent, ClrLiftI18nService, DatagridSelectionComponent, TranslatePipe} from 'clr-lift';
import {STATUS_KEYS, type Organization} from './organization-example.data';

@Component({
  selector: 'app-single-organization-grid',
  imports: [AlertComponent, ClarityModule, ReactiveFormsModule, TranslatePipe, DatagridSelectionComponent],
  templateUrl: './simple-single.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SingleOrganizationGridComponent {
  private readonly i18n = inject(ClrLiftI18nService);
  private readonly organizationService = inject(OrganizationService);

  readonly organizationsQuery = queryResource(() => this.organizationService.listQuery('scope-1'));
  readonly pageSize = 2;
  readonly page = signal(1);
  readonly pageItems = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.organizationsQuery.value()?.slice(start, start + this.pageSize) ?? [];
  });
  readonly organizationId = new FormControl<string | null>(null);
  readonly organizationKey = (item: Organization) => item.id;
  readonly details = signal<Organization | null>(null);
  readonly statusKeys = STATUS_KEYS;
  readonly isSelectable = (item: Organization) => item.status !== 'maintenance';
  readonly availability = (item: Organization) => ({
    disabled: !this.isSelectable(item),
    disabledReason: this.i18n.translate(STATUS_KEYS[item.status]),
  });
}
