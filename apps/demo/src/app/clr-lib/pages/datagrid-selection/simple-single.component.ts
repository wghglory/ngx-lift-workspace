import {OrganizationService} from './organization.service';
import {queryResource} from 'ngx-lift';
import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ClarityModule, type ClrDatagridStateInterface} from '@clr/angular';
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
  private readonly nameFilter = signal('');
  private readonly nameSort = signal<ClrDatagridStateInterface<Organization>['sort']>(undefined);
  readonly matchingItems = computed(() => {
    const filter = this.nameFilter();
    const sort = this.nameSort();
    const items = (this.organizationsQuery.value() ?? []).filter((item) => item.name.toLowerCase().includes(filter));
    return sort?.by === 'name'
      ? items.sort((a, b) => (sort.reverse ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name)))
      : items;
  });
  readonly pageItems = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.matchingItems().slice(start, start + this.pageSize);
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

  refresh(state: ClrDatagridStateInterface<Organization>): void {
    const filters: unknown[] = state.filters ?? [];
    const nameFilter = filters.find(
      (filter): filter is {property: 'name'; value: string} =>
        typeof filter === 'object' &&
        filter !== null &&
        'property' in filter &&
        filter.property === 'name' &&
        'value' in filter &&
        typeof filter.value === 'string',
    );
    this.nameFilter.set(nameFilter?.value.trim().toLowerCase() ?? '');
    this.nameSort.set(state.sort);
  }
}
